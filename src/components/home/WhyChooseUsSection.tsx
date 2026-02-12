import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle2, 
  ArrowRight, 
  Award, 
  Users, 
  Handshake, 
  Target 
} from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Women-Owned Business",
    description: "Proudly certified as a women-owned business, bringing diverse perspectives to staffing.",
  },
  {
    icon: Handshake,
    title: "Personalized Approach",
    description: "We take time to understand your unique needs and deliver tailored solutions.",
  },
  {
    icon: Users,
    title: "Expert Recruiters",
    description: "Our team brings decades of combined experience across multiple industries.",
  },
  {
    icon: Target,
    title: "Quality-First Matching",
    description: "Rigorous screening ensures every candidate is the right fit for your culture.",
  },
];

const benefits = [
  "Pre-screened, qualified candidates",
  "24/7 support for urgent staffing needs",
  "Flexible contract terms",
  "Local offices across Ontario",
  "Industry-specific expertise",
  "Fast turnaround times",
];

export function WhyChooseUsSection() {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div>
            <span className="mb-4 inline-block rounded-full bg-teal-light px-4 py-1.5 text-sm font-semibold text-primary">
              Why Pathfinder?
            </span>
            <h2 className="mb-6 text-3xl font-bold text-foreground sm:text-4xl">
              Your Trusted Canadian Staffing Partner
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              For over 15 years, Pathfinder Staffing has been connecting top talent with leading 
              employers across Ontario. Our personalized approach and deep industry expertise 
              set us apart from the competition.
            </p>

            {/* Benefits List */}
            <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/about">
                <Button size="lg">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-card"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-coral-light">
                  <feature.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
