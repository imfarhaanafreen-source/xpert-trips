import { UserCheck, Zap, Globe, ShieldCheck, Headphones, Heart } from "lucide-react";

const reasons = [
  {
    icon: UserCheck,
    title: "Personal Travel Designer",
    description:
      "A dedicated travel expert who learns your preferences and crafts every detail of your journey to match your vision.",
  },
  {
    icon: Zap,
    title: "Fast & Responsive",
    description:
      "Quick turnaround on itineraries, real-time updates, and instant communication whenever you need us.",
  },
  {
    icon: Globe,
    title: "Deep Destination Expertise",
    description:
      "Years of first-hand experience across India and beyond — we know every hidden gem and luxury enclave.",
  },
  {
    icon: ShieldCheck,
    title: "Safety & Comfort First",
    description:
      "Vetted accommodations, trusted transport partners, and comprehensive safety protocols for complete peace of mind.",
  },
  {
    icon: Headphones,
    title: "24/7 Concierge Support",
    description:
      "From pre-departure to your return, our team is always just a message away — ensuring nothing is ever left to chance.",
  },
  {
    icon: Heart,
    title: "Crafted with Passion",
    description:
      "Every itinerary is built with genuine care and attention — because we believe travel is not just a trip, it's a lifelong memory.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-[#C9A96E] mb-4">
            Why Xpert Trips
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
            Travel Should Feel Effortless
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
            We handle every complexity so you can focus on the experience.
            Here{"'"}s what sets us apart.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group rounded-2xl border border-border bg-background p-8 lg:p-10 hover:border-[#C9A96E]/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground mb-6 group-hover:bg-[#C9A96E] group-hover:text-primary transition-colors duration-300">
                <reason.icon className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                {reason.title}
              </h3>
              <p className="text-base leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
