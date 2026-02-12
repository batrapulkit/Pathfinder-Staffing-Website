import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Users,
  Clock,
  FileCheck,
  Target,
  ArrowRight,
  CheckCircle2,
  Shield,
  Zap,
  Award,
  Headphones
} from "lucide-react";

const solutions = [
  {
    icon: Clock,
    title: "Temporary Staffing",
    description: "Quickly fill short-term needs, cover absences, or manage seasonal fluctuations with pre-screened professionals.",
  },
  {
    icon: Users,
    title: "Temp-to-Hire",
    description: "Evaluate candidates in a real work environment before making permanent hiring decisions.",
  },
  {
    icon: FileCheck,
    title: "Permanent Placement",
    description: "Let us handle the full recruitment process to find your next star employee.",
  },
  {
    icon: Target,
    title: "Contract Staffing",
    description: "Access specialized talent for project-based work without long-term commitments.",
  },
];

const process = [
  {
    step: "01",
    title: "Consultation",
    description: "We meet with you to understand your staffing needs, company culture, and specific requirements.",
  },
  {
    step: "02",
    title: "Candidate Sourcing",
    description: "Our recruiters tap into our extensive talent pool and networks to find qualified candidates.",
  },
  {
    step: "03",
    title: "Screening & Selection",
    description: "We conduct thorough interviews, skills assessments, and background checks.",
  },
  {
    step: "04",
    title: "Presentation",
    description: "We present you with a shortlist of qualified candidates that match your requirements.",
  },
  {
    step: "05",
    title: "Placement & Support",
    description: "We handle onboarding and provide ongoing support to ensure success.",
  },
];

const benefits = [
  { icon: Zap, title: "Fast Turnaround", description: "Get qualified candidates within 24-48 hours" },
  { icon: Shield, title: "Quality Guarantee", description: "Rigorous screening ensures the right fit" },
  { icon: Award, title: "Industry Expertise", description: "Specialized knowledge across multiple sectors" },
  { icon: Headphones, title: "Dedicated Support", description: "Personal account manager for your needs" },
];

export default function EmployersPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-hero py-20 lg:py-28">
        <div className="container-custom">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-4 inline-block rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium text-primary-foreground">
                For Employers
              </span>
              <h1 className="mb-6 text-4xl font-bold text-primary-foreground sm:text-5xl">
                Build Your Dream Team with Confidence
              </h1>
              <p className="mb-8 text-xl text-primary-foreground/80">
                Partner with Pathfinder Staffing for reliable, pre-screened candidates 
                delivered quickly. Our expertise spans multiple industries and staffing solutions.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact">
                  <Button variant="hero" size="lg">
                    Request Staff
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="hero-outline" size="lg">
                    Our Solutions
                  </Button>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="rounded-xl bg-primary-foreground/10 p-5 backdrop-blur-sm">
                  <benefit.icon className="mb-3 h-8 w-8 text-accent" />
                  <h3 className="mb-1 font-semibold text-primary-foreground">{benefit.title}</h3>
                  <p className="text-sm text-primary-foreground/70">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="mb-4 inline-block rounded-full bg-teal-light px-4 py-1.5 text-sm font-semibold text-primary">
              Staffing Solutions
            </span>
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Tailored Solutions for Every Need
            </h2>
            <p className="text-lg text-muted-foreground">
              Whether you need temporary coverage or permanent placements, we have the expertise 
              to find the right talent for your team.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {solutions.map((solution) => (
              <Link
                key={solution.title}
                to="/services"
                className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-light transition-colors group-hover:bg-primary">
                  <solution.icon className="h-7 w-7 text-primary transition-colors group-hover:text-primary-foreground" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">{solution.title}</h3>
                <p className="text-muted-foreground">{solution.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="section-padding bg-muted/30" id="process">
        <div className="container-custom">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="mb-4 inline-block rounded-full bg-coral-light px-4 py-1.5 text-sm font-semibold text-accent">
              How We Work
            </span>
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Our Proven Process
            </h2>
            <p className="text-lg text-muted-foreground">
              A streamlined approach that delivers quality candidates efficiently.
            </p>
          </div>

          <div className="relative mx-auto max-w-4xl">
            {process.map((step, index) => (
              <div key={step.step} className="relative mb-8 flex gap-6 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                    {step.step}
                  </div>
                  {index < process.length - 1 && (
                    <div className="mt-2 h-full w-0.5 bg-border" />
                  )}
                </div>
                <div className="pb-8">
                  <h3 className="mb-2 text-xl font-semibold text-foreground">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner With Us */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="rounded-2xl bg-primary p-8 text-primary-foreground lg:p-12">
              <h3 className="mb-6 text-2xl font-bold lg:text-3xl">Why Partner with Pathfinder?</h3>
              <div className="space-y-4">
                {[
                  "15+ years of staffing expertise in Ontario",
                  "98% client satisfaction rate",
                  "Rapid response times for urgent needs",
                  "Thorough candidate screening and vetting",
                  "Dedicated account manager support",
                  "Flexible contract terms",
                  "Local market knowledge",
                  "Comprehensive onboarding support",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="mb-6 text-3xl font-bold text-foreground sm:text-4xl">
                Your Success Is Our Priority
              </h2>
              <p className="mb-6 text-lg text-muted-foreground">
                At Pathfinder Staffing, we understand that finding the right talent is critical 
                to your business success. That's why we go beyond traditional staffing to become 
                a true partner in your workforce strategy.
              </p>
              <p className="mb-8 text-lg text-muted-foreground">
                Our team takes the time to understand your company culture, business goals, 
                and specific requirements to ensure every placement is a perfect fit.
              </p>
              <Link to="/contact">
                <Button size="lg">
                  Schedule a Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container-custom text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary-foreground sm:text-4xl">
            Ready to Find Your Next Great Hire?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/80">
            Contact us today to discuss your staffing needs. Our team is ready to help 
            you build the workforce your business deserves.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button variant="hero" size="lg">
                Request Staff Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <a href="tel:+16476601508">
              <Button variant="hero-outline" size="lg">
                Call 647-660-1508
              </Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
