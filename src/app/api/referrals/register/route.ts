import { NextResponse } from "next/server";
import { createClient as createSupabaseAdmin } from "@supabase/supabase-js";

interface RegisterReferralBody {
  referredUserId?: string;
  referredEmail?: string;
  inviteCode?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RegisterReferralBody;
    const referredUserId = body.referredUserId?.trim();
    const referredEmail = body.referredEmail?.trim();
    const inviteCode = body.inviteCode?.trim().toUpperCase();

    if (!referredUserId || !referredEmail || !inviteCode) {
      return NextResponse.json(
        { registered: false, reason: "Missing required fields" },
        { status: 400 }
      );
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !serviceKey || url.includes("your-project-id")) {
      return NextResponse.json({ registered: false, reason: "DB not configured" });
    }

    const adminDb = createSupabaseAdmin(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    // Find referrer by invite_code (case-insensitive)
    const { data: referrer } = await adminDb
      .from("profiles")
      .select("id, email, invite_code")
      .ilike("invite_code", inviteCode)
      .maybeSingle();

    if (!referrer || referrer.id === referredUserId) {
      return NextResponse.json({
        registered: false,
        reason: "Invalid or self referral code",
      });
    }

    // Prevent duplicate referral entries for the same referred user
    const { data: existing } = await adminDb
      .from("referrals")
      .select("id")
      .eq("referred_user_id", referredUserId)
      .maybeSingle();

    if (existing) {
      return NextResponse.json({ registered: true, duplicate: true });
    }

    // Read configured signup bonus from platform_settings
    const { data: settings } = await adminDb
      .from("platform_settings")
      .select("referral_signup_bonus_cents")
      .eq("id", 1)
      .maybeSingle();

    const bonusCents =
      typeof settings?.referral_signup_bonus_cents === "number"
        ? settings.referral_signup_bonus_cents
        : 150;

    await Promise.all([
      adminDb.from("referrals").insert({
        referrer_id: referrer.id,
        referred_user_id: referredUserId,
        referred_email: referredEmail,
        bonus_cents: bonusCents,
        claimed: false,
      }),
      adminDb
        .from("profiles")
        .update({ referred_by: referrer.invite_code })
        .eq("id", referredUserId),
      adminDb.from("user_notifications").insert({
        user_id: referrer.id,
        title: "New Referral Joined!",
        message: `${referredEmail} signed up using your invite code. Claim your $${(bonusCents / 100).toFixed(2)} bonus in Invite Friends.`,
        type: "info",
      }),
    ]);

    return NextResponse.json({ registered: true, bonus_cents: bonusCents });
  } catch {
    return NextResponse.json({ registered: false }, { status: 200 });
  }
}
