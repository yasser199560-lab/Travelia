import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui";

export function Hero() {
  return (
    <section className="relative h-[480px] overflow-hidden bg-navy sm:h-[560px] md:h-[640px]">
      <Image
        src="/images/hero-santorini.jpg"
        alt="Cliffside blue-domed church overlooking the sea in Santorini, Greece"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/50 to-navy/10" />

      <Container className="relative flex h-full items-center px-4 sm:px-10">
        <div className="max-w-xl">
          <h1 className="text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
            Plan trips.
            <br />
            Book moments.
          </h1>
          <p className="mt-4 text-base text-white/85 sm:mt-6 sm:text-lg">
            Your journey starts here—discover places, find stays, and create
            memories that last.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
            <Link
              href="/destinations"
              className="inline-flex items-center justify-center rounded-md bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal/90 sm:px-6 sm:py-3"
            >
              Explore destinations
            </Link>
            <Link
              href="/plan-a-trip"
              className="inline-flex items-center justify-center rounded-md border border-white/70 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 sm:px-6 sm:py-3"
            >
              Start planning
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}