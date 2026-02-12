import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Search, Users } from "lucide-react";

export function CTASection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Job Seekers CTA */}
          <div className="group relative overflow-hidden rounded-2xl bg-primary p-8 text-primary-foreground sm:p-10">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary-foreground" />
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-primary-foreground" />
            </div>

            <div className="relative">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary-foreground/20">
                <Search className="h-7 w-7" />
              </div>
              <h3 className="mb-4 text-2xl font-bold sm:text-3xl">Looking for Your Next Opportunity?</h3>
              <p className="mb-6 text-primary-foreground/80">
                Browse hundreds of open positions across Ontario. From temporary assignments to 
                permanent careers, we'll help you find the perfect fit.
              </p>
              <ul className="mb-8 space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Access exclusive job opportunities
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Free resume review and career coaching
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Quick application process
                </li>
              </ul>
              <Link to="/job-seekers">
                <Button variant="hero" size="lg" className="group-hover:shadow-lg">
                  Find Jobs
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Employers CTA */}
          <div className="group relative overflow-hidden rounded-2xl border-2 border-primary bg-card p-8 sm:p-10">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary" />
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-primary" />
            </div>

            <div className="relative">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-light">
                <Users className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-4 text-2xl font-bold text-foreground sm:text-3xl">Need to Build Your Team?</h3>
              <p className="mb-6 text-muted-foreground">
                Partner with us for reliable, pre-screened candidates delivered quickly. 
                Our expertise spans multiple industries and staffing solutions.
              </p>
              <ul className="mb-8 space-y-2 text-sm text-foreground">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Tailored staffing solutions
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Rigorous candidate screening
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Dedicated account management
                </li>
              </ul>
              <Link to="/employers">
                <Button size="lg" className="group-hover:shadow-lg">
                  Hire Talent
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
