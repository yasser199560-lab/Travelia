import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui";
import {
  BeachIcon,
  ColumnsIcon,
  DiamondIcon,
  FamilyIcon,
  HeartsIcon,
  LeafIcon,
  LoungeChairIcon,
  MapPinIcon,
  MountainIcon,
  SoloIcon,
} from "./icons";
import { connectDB } from "@/lib/db/mongoose";
import { Mood } from "@/models";

type MoodDoc = {
  _id: string;
  name: string;
  slug: string;
  icon: string | null;
};

const DEFAULT_ICON_BY_SLUG: Record<string, typeof MountainIcon> = {
  adventure: MountainIcon,
  relaxation: LoungeChairIcon,
  romantic: HeartsIcon,
  nature: LeafIcon,
  cultural: ColumnsIcon,
  luxury: DiamondIcon,
  beach: BeachIcon,
  family: FamilyIcon,
  solo: SoloIcon,
};

async function getMoods(): Promise<MoodDoc[]> {
  await connectDB();

  const moods = await Mood.find({ isActive: true })
    .sort({ name: 1 })
    .select("name slug icon")
    .lean();

  return JSON.parse(JSON.stringify(moods));
}

export async function ExploreByMood() {
  const moods = await getMoods();

  return (
    <section
      id="explore-by-mood"
      className="scroll-mt-24 bg-gray-light py-12 sm:py-16 md:py-20"
    >
      <Container className="px-4 sm:px-10">
        <h2 className="text-2xl font-bold text-navy sm:text-3xl">Explore by mood</h2>

        {moods.length === 0 ? (
          <p className="mt-10 text-sm text-gray-dark">
            No moods published yet — check back soon.
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-3 gap-4 sm:grid-cols-5 md:grid-cols-6 sm:gap-6">
            {moods.map((mood) => {
              const isImageIcon = mood.icon?.startsWith("http");
              const FallbackIcon = DEFAULT_ICON_BY_SLUG[mood.slug] ?? MapPinIcon;

              return (
                <Link
                  key={mood._id}
                  href={`/explore-by-mood/${mood.slug}`}
                  className="flex flex-col items-center gap-2 rounded-lg p-3 text-center transition-colors hover:text-teal sm:gap-3 sm:px-2"
                >
                  {isImageIcon ? (
                    <div className="relative h-7 w-7 sm:h-8 sm:w-8">
                      <Image src={mood.icon as string} alt={mood.name} fill className="object-contain" />
                    </div>
                  ) : (
                    <FallbackIcon className="h-7 w-7 text-teal sm:h-8 sm:w-8" />
                  )}
                  <span className="text-xs font-medium text-navy sm:text-sm">{mood.name}</span>
                </Link>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}