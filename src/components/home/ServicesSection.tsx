import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  Clock, 
  FileCheck, 
  Briefcase, 
  ArrowRight,
  Building2,
  Wrench,
  Monitor,
  HardHat
} from "lucide-react";

const services = [
  {
    icon: Clock,
    title: "Temporary Staffing",
    description: "Flexible workforce solutions for short-term projects, seasonal demands, or unexpected absences.",
    href: "/services/staffing#temporary",
  },
  {
    icon: Users,
    title: "Temp-to-Hire",
    description: "Evaluate candidates on the job before making a permanent hiring decision.",
    href: "/services/staffing#temp-to-hire",
  },
  {
    icon: FileCheck,
    title: "Permanent Placement",
    description: "Find your next star employee with our comprehensive recruitment and screening process.",
    href: "/services/staffing#permanent",
  },
  {
    icon: Briefcase,
    title: "Contract Staffing",
    description: "Specialized professionals for project-based work and long-term contracts.",
    href: "/services/staffing#contract",
  },
];

const industries = [
  { icon: Building2, name: "Office & Admin", count: "150+ roles" },
  { icon: HardHat, name: "Industrial", count: "200+ roles" },
  { icon: Monitor, name: "IT & Tech", count: "80+ roles" },
  { icon: Wrench, name: "Skilled Trades", count: "120+ roles" },
];

export function ServicesSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-teal-light px-4 py-1.5 text-sm font-semibold text-primary">
            Our Services
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            Tailored Staffing Solutions for Every Need
          </h2>
          <p className="text-lg text-muted-foreground">
            From temporary coverage to permanent placements, we provide comprehensive staffing services 
            designed to meet your unique workforce requirements.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Link
              key={service.title}
              to={service.href}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-light transition-colors group-hover:bg-primary">
                <service.icon className="h-7 w-7 text-primary transition-colors group-hover:text-primary-foreground" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground group-hover:text-primary">
                {service.title}
              </h3>
              <p className="mb-4 text-muted-foreground">
                {service.description}
              </p>
              <span className="inline-flex items-center text-sm font-medium text-primary">
                Learn more
                <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        {/* Industries We Serve */}
        <div className="rounded-2xl bg-muted/50 p-8 sm:p-12">
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div className="text-center lg:text-left">
              <h3 className="mb-2 text-2xl font-bold text-foreground">Industries We Serve</h3>
              <p className="max-w-lg text-muted-foreground">
                We specialize in placing talented professionals across diverse industries, 
                from office administration to skilled industrial roles.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {industries.map((industry) => (
                <div
                  key={industry.name}
                  className="flex flex-col items-center rounded-xl bg-card p-4 shadow-sm"
                >
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-coral-light">
                    <industry.icon className="h-6 w-6 text-accent" />
                  </div>
                  <p className="text-center text-sm font-medium text-foreground">{industry.name}</p>
                  <p className="text-xs text-muted-foreground">{industry.count}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link to="/services">
            <Button size="lg" variant="outline">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
