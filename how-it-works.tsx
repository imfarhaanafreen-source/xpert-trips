const steps = [
  {
    number: "01",
    title: "Tell Us Your Dream",
    description:
      "Share your travel vision — destinations, dates, interests, and any special requests. We listen first.",
  },
  {
    number: "02",
    title: "We Design Your Journey",
    description:
      "Our experts craft a bespoke itinerary tailored to your pace, preferences, and budget — down to every detail.",
  },
  {
    number: "03",
    title: "Travel with Peace of Mind",
    description:
      "Depart knowing every element is handled. Enjoy 24/7 on-ground support and curated experiences at every turn.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-[#C9A96E] mb-4">
            How It Works
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
            Three Simple Steps to Your Perfect Trip
          </h2>
        </div>

        {/* Steps */}
        <div className="grid gap-8 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.number} className="relative text-center lg:text-left">
              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-px bg-border" />
              )}
              <div className="relative">
                <span className="font-serif text-6xl lg:text-7xl font-bold text-[#C9A96E]/15">
                  {step.number}
                </span>
                <h3 className="font-serif text-2xl font-bold text-foreground mt-4 mb-4">
                  {step.title}
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground max-w-sm mx-auto lg:mx-0">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
