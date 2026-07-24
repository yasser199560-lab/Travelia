import Link from "next/link";
import { Container } from "@/components/ui";

export function CTA() {
  return (
    <section className="bg-navy py-10 sm:py-14">
      <Container className="flex flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-10">
        <div className="text-center sm:text-left">
          <h2 className="text-xl font-bold text-white sm:text-2xl">Ready to travel?</h2>
          <p className="mt-1 text-sm text-white/75 sm:text-base">Your next adventure is just a plan away.</p>
        </div>
        <Link
          href="/plan-a-trip"
          className="inline-flex w-full items-center justify-center rounded-md bg-teal px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal/90 sm:w-auto"
        >
          Get started
        </Link>
      </Container>
    </section>
  );
}