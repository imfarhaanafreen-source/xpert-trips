import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary border-t border-primary-foreground/10">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <span className="font-serif text-2xl font-bold text-primary-foreground">
              Xpert Trips
            </span>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-primary-foreground/70">
              Premium, personalized travel experiences designed for discerning
              US travelers. India specialists with a global reach — your
              journey, our expertise.
            </p>
            {/* Social Links */}
            <div className="mt-6 flex gap-4">
              <a
                href="https://www.instagram.com/xperttrips"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground/70 hover:bg-primary-foreground/20 hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a
                href="https://www.facebook.com/traavelbug9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground/70 hover:bg-primary-foreground/20 hover:text-primary-foreground transition-colors"
                aria-label="Facebook"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a
                href="https://www.linkedin.com/company/traavel-bug"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground/70 hover:bg-primary-foreground/20 hover:text-primary-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-primary-foreground mb-4 text-sm tracking-wider uppercase">
              Contact
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#C9A96E] mt-0.5 flex-shrink-0" />
                <a href="mailto:contact@xperttrips.com" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  contact@xperttrips.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#C9A96E] mt-0.5 flex-shrink-0" />
                <a href="tel:+1234567890" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#C9A96E] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-primary-foreground/70">
                  Austin, Texas - United States
                </span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-primary-foreground mb-4 text-sm tracking-wider uppercase">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="#experiences" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Experiences
                </a>
              </li>
              <li>
                <a href="#why-us" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Testimonials
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center gap-4 border-t border-primary-foreground/10 pt-8 sm:flex-row sm:justify-between">
          <p className="text-xs text-primary-foreground/50">
            {`© ${new Date().getFullYear()} Xpert Trips. All rights reserved.`}
          </p>
          <p className="text-xs text-primary-foreground/50">
            Xpert Trips is powered by{" "}
            <a
              href="https://traavelbug.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C9A96E] hover:text-[#D4B97E] underline underline-offset-2 transition-colors"
            >
              Traavel Bug
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
