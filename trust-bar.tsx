import { Shield, Users, MapPin, Sparkles, MessageCircle } from "lucide-react";

const trustItems = [
  { icon: Users, label: "US Traveler Focused" },
  { icon: Shield, label: "Vetted Partners" },
  { icon: MapPin, label: "On-Ground Assistance" },
  { icon: Sparkles, label: "Curated Experiences" },
  { icon: MessageCircle, label: "Transparent Communication" },
];

export function TrustBar() {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-14">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          {trustItems.map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-3 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                <item.icon className="h-5 w-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground tracking-wide">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
