import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui";
import { StarIcon } from "./icons";
import { connectDB } from "@/lib/db/mongoose";
import { Destination } from "@/models";

type FeaturedDestination = {
  _id: string;
  title: string;
  city: string;
  country: string;
  thumbnail: string | null;
  ratingAverage: number;
  reviewCount: number;
  estimatedBudget: number;
  slug: string;
};

function budgetSymbol(amount: number) {
  if (amount < 800) return "$";
  if (amount < 2000) return "$$";
  return "$$$";
}

async function getFeaturedDestinations(): Promise<FeaturedDestination[]> {
  await connectDB();

  const destinations = await Destination.find({ isPublished: true })
    .sort({ ratingAverage: -1 })
    .limit(3)
    .select("title city country thumbnail ratingAverage reviewCount estimatedBudget slug")
    .lean();

  return JSON.parse(JSON.stringify(destinations));
}

export async function FeaturedDestinations() {
  const destinations = await getFeaturedDestinations();

  return (
    <section id="destinations" className="scroll-mt-24 py-12 sm:py-16 md:py-20">
      <Container className="px-4 sm:px-10">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">Featured destinations</h2>
          <Link href="/destinations" className="text-sm font-medium text-teal hover:underline">
            View all
          </Link>
        </div>

        {destinations.length === 0 ? (
          <p className="mt-10 text-sm text-gray-dark">
            No destinations published yet — check back soon.
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 sm:gap-6">
            {destinations.map((destination) => (
              <Link
                key={destination._id}
                href={`/destinations/${destination.slug}`}
                className="group overflow-hidden rounded-xl border border-gray-medium/60 transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-light">
                  <Image
                    src={destination.thumbnail || "/images/destinations/santorini.jpg"}
                    alt={destination.title}
                    fill
                    sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-navy">{destination.title}</h3>
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1 text-gray-dark">
                      <StarIcon className="h-4 w-4 text-turquoise" />
                      {destination.ratingAverage.toFixed(1)} (
                      {destination.reviewCount.toLocaleString()})
                    </span>
                    <span className="text-gray-dark">
                      Budget: {budgetSymbol(destination.estimatedBudget)}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}