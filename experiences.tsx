import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const experiences = [
  {
    title: "Private Chauffeur & Transfers",
    description:
      "Travel in comfort with handpicked drivers and luxury vehicles, ensuring seamless journeys between every destination.",
    image: "/images/experience-chauffeur.jpg",
    alt: "Luxury chauffeur service on scenic Indian roads",
  },
  {
    title: "Cultural & Heritage Journeys",
    description:
      "Walk through centuries of history with expert-guided tours of India's most magnificent palaces, temples, and heritage sites.",
    image: "/images/experience-heritage.jpg",
    alt: "Ornate heritage palace interior in Rajasthan",
  },
  {
    title: "Nature & Spiritual Escapes",
    description:
      "Find peace on Kerala's backwaters, meditate in the Himalayas, or discover tranquil retreats far from the ordinary.",
    image: "/images/experience-nature.jpg",
    alt: "Traditional houseboat on serene Kerala backwaters",
  },
  {
    title: "Tailor-Made Vacations Worldwide",
    description:
      "From the Greek islands to the Swiss Alps, we design bespoke journeys to the world's most coveted destinations.",
    image: "/images/experience-worldwide.jpg",
    alt: "Stunning Santorini sunset view with white buildings",
  },
];

export function Experiences() {
  return (
    <section id="experiences" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16 lg:mb-20">
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-[#C9A96E] mb-4">
            Featured Experiences
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
            Journeys Crafted for the Extraordinary
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
            Every itinerary is a masterpiece — designed around your interests,
            pace, and sense of wonder.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {experiences.map((exp) => (
            <div
              key={exp.title}
              className="group relative overflow-hidden rounded-2xl bg-card shadow-sm hover:shadow-xl transition-shadow duration-500"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src={exp.image || "/placeholder.svg"}
                  alt={exp.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-primary-foreground lg:text-2xl">
                      {exp.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80 max-w-md">
                      {exp.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0 mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 group-hover:bg-[#C9A96E] group-hover:border-[#C9A96E] transition-all duration-300">
                    <ArrowUpRight className="h-4 w-4 text-primary-foreground group-hover:text-primary transition-colors duration-300" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
