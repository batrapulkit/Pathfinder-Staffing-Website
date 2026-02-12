import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Linkedin, Facebook, Twitter } from "lucide-react";

const footerLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Team", href: "/about#team" },
    { name: "Careers", href: "/careers" },
    { name: "Blog", href: "/blog" },
  ],
  services: [
    { name: "Staffing Services", href: "/services/staffing" },
    { name: "Consulting Services", href: "/services/consulting" },
    { name: "Industries", href: "/services/industries" },
    { name: "Temporary Staffing", href: "/services/staffing#temporary" },
  ],
  forJobSeekers: [
    { name: "Find Jobs", href: "/job-seekers" },
    { name: "Submit Resume", href: "/job-seekers#submit-resume" },
    { name: "Career Resources", href: "/blog" },
    { name: "Job Alerts", href: "/job-seekers#alerts" },
  ],
  forEmployers: [
    { name: "Hire Talent", href: "/employers" },
    { name: "Our Process", href: "/employers#process" },
    { name: "Request Staff", href: "/contact" },
    { name: "Client Portal", href: "/employers#portal" },
  ],
};

const locations = [
  { city: "Brampton", phone: "647-660-1508" },
  { city: "Kitchener", phone: "519-513-1058" },
  { city: "Cambridge", phone: "519-513-1058" },
  { city: "Ottawa", phone: "613-366-1872" },
];

export function Footer() {
  return (
    <footer className="bg-navy text-primary-foreground">
      {/* Main Footer */}
      <div className="container-custom section-padding">
        <div className="grid gap-12 lg:grid-cols-6">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
                <span className="text-2xl font-bold text-primary-foreground">P</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold">Pathfinder</span>
                <span className="text-sm font-medium text-primary-foreground/70">Staffing Inc.</span>
              </div>
            </Link>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-primary-foreground/80">
              Your trusted partner for staffing solutions across Canada. We connect exceptional talent with leading employers, 
              providing personalized service and industry expertise since 2010.
            </p>
            <div className="flex gap-3">
              <a
                href="https://linkedin.com/company/pathfinder-staffing-inc"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com/pathfinderstaffing"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com/pathfinderjobs"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-sm text-primary-foreground/80 transition-colors hover:text-accent">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-sm text-primary-foreground/80 transition-colors hover:text-accent">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">Job Seekers</h3>
            <ul className="space-y-3">
              {footerLinks.forJobSeekers.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-sm text-primary-foreground/80 transition-colors hover:text-accent">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">Employers</h3>
            <ul className="space-y-3">
              {footerLinks.forEmployers.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-sm text-primary-foreground/80 transition-colors hover:text-accent">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Locations */}
        <div className="mt-12 border-t border-primary-foreground/10 pt-12">
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">Our Locations</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {locations.map((location) => (
              <div key={location.city} className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="font-medium">{location.city}, ON</p>
                  <a href={`tel:${location.phone.replace(/-/g, "")}`} className="text-sm text-primary-foreground/70 hover:text-accent">
                    {location.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl bg-primary-foreground/5 p-8 sm:flex-row">
          <div>
            <h3 className="text-xl font-bold">Ready to get started?</h3>
            <p className="text-primary-foreground/70">Let's discuss how we can help you achieve your staffing goals.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/contact">
              <Button variant="accent" size="lg">
                Contact Us
              </Button>
            </Link>
            <a href="mailto:info@pathfinderstaffing.ca">
              <Button variant="hero-outline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Mail className="mr-2 h-4 w-4" />
                Email Us
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-custom flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Pathfinder Staffing Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-sm text-primary-foreground/60 hover:text-primary-foreground">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm text-primary-foreground/60 hover:text-primary-foreground">
              Terms of Service
            </Link>
            <Link to="/accessibility" className="text-sm text-primary-foreground/60 hover:text-primary-foreground">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
