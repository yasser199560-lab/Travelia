import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui";

const FOOTER_LINKS = [
  { href: "/#destinations", label: "Destinations" },
  { href: "/#bookings", label: "Bookings" },
  { href: "/help", label: "Help" },
];

export function Footer() {
  return (
    <footer className="bg-deep-blue py-8">
      <Container className="flex flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:gap-4 sm:px-10">
        <div className="relative h-9 w-36">
          <Image
            src="/travelia-logo.png"
            alt="Travelia"
            fill
            sizes="144px"
            className="object-contain object-center brightness-0 invert sm:object-left"
          />
        </div>

        <nav className="flex flex-wrap justify-center gap-4 sm:gap-6" aria-label="Footer">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-white/75 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="text-center text-sm text-white/60 sm:text-right">
          © {new Date().getFullYear()} Travelia. Amazing Time.
        </p>
      </Container>
    </footer>
  );
}