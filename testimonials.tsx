import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Xpert Trips made our India trip absolutely magical. From the private driver to the palace stay in Udaipur, every detail was perfect. We felt safe, cared for, and completely at ease the entire time.",
    author: "Sarah & Michael D.",
    location: "San Francisco, CA",
    trip: "Rajasthan Heritage Tour",
  },
  {
    quote:
      "As first-time visitors to India, we were nervous about everything. Xpert Trips took care of it all — the visas, hotels, guides, even restaurant recommendations. It was truly a white-glove experience.",
    author: "Priya & Rohan K.",
    location: "Chicago, IL",
    trip: "Golden Triangle & Kerala",
  },
  {
    quote:
      "Our honeymoon was beyond anything we imagined. The houseboat in Kerala, the surprise dinner in Jaipur — these are memories we'll cherish forever. Thank you, Xpert Trips.",
    author: "Jennifer L.",
    location: "New York, NY",
    trip: "Honeymoon across India",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-[#C9A96E] mb-4">
            Testimonials
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
            Trusted by Travelers Across America
          </h2>
        </div>

        {/* Testimonial Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="flex flex-col rounded-2xl border border-border bg-background p-8 lg:p-10"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={`star-${t.author}-${i}`}
                    className="h-4 w-4 fill-[#C9A96E] text-[#C9A96E]"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="flex-1 text-base leading-relaxed text-foreground mb-8">
                {`"${t.quote}"`}
              </blockquote>

              {/* Author */}
              <div className="border-t border-border pt-6">
                <p className="font-semibold text-foreground">{t.author}</p>
                <p className="text-sm text-muted-foreground mt-1">{t.location}</p>
                <p className="text-sm text-[#C9A96E] mt-1 font-medium">{t.trip}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
