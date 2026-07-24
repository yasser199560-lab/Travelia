import { Container } from "@/components/ui";
import { MapPinIcon, PassportIcon, SuitcaseIcon } from "./icons";

const STEPS = [
  {
    number: 1,
    icon: MapPinIcon,
    title: "Discover destinations",
    description: "Explore handpicked places and find inspiration for your next trip.",
  },
  {
    number: 2,
    icon: PassportIcon,
    title: "Verify passport once",
    description: "Save time by verifying your passport a single time, securely.",
  },
  {
    number: 3,
    icon: SuitcaseIcon,
    title: "Book & go",
    description: "Book stays and experiences, then get ready to travel.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-gray-light py-12 sm:py-16 md:py-20">
      <Container className="px-4 sm:px-10">
        <h2 className="text-center text-2xl font-bold text-navy sm:text-3xl">How it works</h2>

        <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6 md:gap-12">
          {STEPS.map((step, index) => (
            <div
              key={step.number}
              className={`group flex flex-col items-center px-4 text-center ${
                index !== 0 ? "border-t border-gray-medium pt-8 sm:border-t-0 sm:border-l sm:pt-0" : ""
              }`}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-teal/15 sm:h-20 sm:w-20">
                <step.icon className="h-7 w-7 text-teal transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-9 sm:w-9" />
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal text-xs font-semibold text-white">
                  {step.number}
                </span>
                <h3 className="text-base font-semibold text-navy">{step.title}</h3>
              </div>
              <p className="mt-2 text-sm text-gray-dark">{step.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}