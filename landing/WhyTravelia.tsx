import { Container } from "@/components/ui";
import { CalendarCheckIcon, ChecklistIcon, WalletIcon } from "./icons";

const REASONS = [
  {
    icon: ChecklistIcon,
    title: "Smart itineraries",
    description: "Custom day-by-day plans built around your interests.",
  },
  {
    icon: CalendarCheckIcon,
    title: "Trusted bookings",
    description: "Handpicked stays and experiences from trusted partners.",
  },
  {
    icon: WalletIcon,
    title: "Budget & checklist tools",
    description: "Stay on budget and never miss a thing with our helpful tools.",
  },
];

export function WhyTravelia() {
  return (
    <section className="py-12 sm:py-16 md:py-20">
      <Container className="px-4 sm:px-10">
        <h2 className="text-center text-2xl font-bold text-navy sm:text-3xl">Why Travelia?</h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-10">
          {REASONS.map((reason) => (
            <div key={reason.title} className="flex gap-4 rounded-xl border border-gray-medium/40 p-4 sm:border-0 sm:p-0">
              <reason.icon className="h-7 w-7 shrink-0 text-teal sm:h-8 sm:w-8" />
              <div>
                <h3 className="font-semibold text-navy">{reason.title}</h3>
                <p className="mt-1 text-sm text-gray-dark">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}