import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { NotFoundArt } from "@/components/illustrations";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-16 text-center">
      <NotFoundArt className="h-auto w-full max-w-[320px]" title="Page not found" />
      <h1 className="mt-4 font-outfit text-3xl font-black text-[#111827] sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#4B5563]">
        The page you requested does not exist or may have been moved.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">
          <ArrowLeft className="h-4 w-4" /> Back to rewardgrip.com
        </Link>
      </Button>
    </main>
  );
}
