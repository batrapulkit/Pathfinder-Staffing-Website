import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import heroImage from "@/assets/hero-workers.jpg";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden gradient-hero">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container-custom relative py-20 sm:py-28 lg:py-36">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-2 text-sm font-medium text-primary-foreground backdrop-blur-sm animate-fade-in">
              <span className="flex h-2 w-2 rounded-full bg-accent" />
              Trusted by 500+ Canadian businesses
            </div>

            <h1 className="mb-6 text-4xl font-extrabold leading-tight text-primary-foreground sm:text-5xl lg:text-6xl animate-fade-in-up">
              Connect with <span className="relative"><span className="relative z-10">Top Talent</span><span className="absolute bottom-2 left-0 z-0 h-3 w-full bg-accent/30" /></span> & Staffing Solutions
            </h1>

            <p className="mb-8 text-lg text-primary-foreground/80 sm:text-xl animate-fade-in-up animation-delay-100">
              Pathfinder Staffing Inc. delivers personalized staffing solutions that connect exceptional candidates with leading employers across Ontario.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center lg:justify-start animate-fade-in-up animation-delay-200">
              <Link to="/contact">
                <Button variant="hero" size="lg" className="w-full sm:w-auto">
                  Get in Touch
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href="tel:+16476601508" className="flex items-center justify-center gap-2 text-primary-foreground hover:text-accent transition-colors">
                <Phone className="h-5 w-5" />
                <span className="font-semibold">647-660-1508</span>
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-primary-foreground/10 pt-8 animate-fade-in-up animation-delay-300">
              <div className="text-center lg:text-left">
                <p className="text-3xl font-bold text-primary-foreground">15+</p>
                <p className="text-sm text-primary-foreground/70">Years Experience</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl font-bold text-primary-foreground">10K+</p>
                <p className="text-sm text-primary-foreground/70">Placements Made</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl font-bold text-primary-foreground">4</p>
                <p className="text-sm text-primary-foreground/70">Ontario Locations</p>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block animate-fade-in animation-delay-200">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent z-10" />
              <img src={heroImage} alt="Professional team collaborating" className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-xl bg-card p-4 shadow-xl animate-float">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success-light">
                  <svg className="h-6 w-6 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-card-foreground">98%</p>
                  <p className="text-sm text-muted-foreground">Client Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="hsl(var(--background))" />
        </svg>
      </div>
    </section>
  );
}
