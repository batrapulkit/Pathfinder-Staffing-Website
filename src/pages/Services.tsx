import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Clock, 
  Users, 
  FileCheck, 
  Briefcase,
  ArrowRight,
  CheckCircle2,
  Building2,
  Wrench,
  Monitor,
  HardHat,
  Headphones,
  Truck
} from "lucide-react";

const staffingServices = [
  {
    id: "temporary",
    icon: Clock,
    title: "Temporary Staffing",
    description: "Flexible workforce solutions for short-term projects, seasonal demands, or unexpected absences. Get qualified workers when you need them most.",
    benefits: [
      "Rapid deployment within 24-48 hours",
      "Fully screened and qualified candidates",
      "Payroll and benefits administration",
      "Flexible contract terms",
    ],
  },
  {
    id: "temp-to-hire",
    icon: Users,
    title: "Temp-to-Hire",
    description: "Evaluate candidates on the job before making a permanent hiring decision. Reduce hiring risks while finding the perfect fit for your team.",
    benefits: [
      "Extended evaluation period",
      "No-risk hiring decisions",
      "Seamless conversion process",
      "Cultural fit assessment",
    ],
  },
  {
    id: "permanent",
    icon: FileCheck,
    title: "Permanent Placement",
    description: "Find your next star employee with our comprehensive recruitment and screening process. We handle the search so you can focus on your business.",
    benefits: [
      "Thorough candidate screening",
      "Skills and personality assessments",
      "Reference and background checks",
      "Placement guarantees",
    ],
  },
  {
    id: "contract",
    icon: Briefcase,
    title: "Contract Staffing",
    description: "Specialized professionals for project-based work and long-term contracts. Access expert talent without long-term commitments.",
    benefits: [
      "Specialized skill sets",
      "Project-based flexibility",
      "Cost-effective solutions",
      "Scalable workforce",
    ],
  },
];

const industries = [
  { icon: Building2, name: "Office & Administrative", description: "Receptionists, administrative assistants, data entry, customer service representatives" },
  { icon: HardHat, name: "General Labour", description: "Warehouse workers, material handlers, production workers, assembly line operators" },
  { icon: Wrench, name: "Skilled Industrial", description: "Forklift operators, machine operators, quality control, maintenance technicians" },
  { icon: Monitor, name: "IT & Technology", description: "Software developers, IT support, network administrators, project managers" },
  { icon: Headphones, name: "Customer Service", description: "Call center agents, customer success, technical support, account managers" },
  { icon: Truck, name: "Logistics & Supply Chain", description: "Drivers, dispatchers, warehouse managers, supply chain coordinators" },
];

export default function ServicesPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-hero py-20 lg:py-28">
        <div className="container-custom text-center">
          <span className="mb-4 inline-block rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium text-primary-foreground">
            Our Services
          </span>
          <h1 className="mb-6 text-4xl font-bold text-primary-foreground sm:text-5xl lg:text-6xl">
            Comprehensive Staffing Solutions
          </h1>
          <p className="mx-auto max-w-3xl text-xl text-primary-foreground/80">
            From temporary coverage to permanent placements, we provide flexible workforce 
            solutions tailored to your unique business needs.
          </p>
        </div>
      </section>

      {/* Staffing Services */}
      <section className="section-padding bg-background" id="staffing">
        <div className="container-custom">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="mb-4 inline-block rounded-full bg-teal-light px-4 py-1.5 text-sm font-semibold text-primary">
              Staffing Services
            </span>
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Flexible Workforce Solutions
            </h2>
            <p className="text-lg text-muted-foreground">
              Choose the staffing model that works best for your organization.
            </p>
          </div>

          <div className="space-y-8">
            {staffingServices.map((service, index) => (
              <div 
                key={service.id}
                id={service.id}
                className={`grid gap-8 lg:grid-cols-2 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className={`flex flex-col justify-center ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-light">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="mb-4 text-2xl font-bold text-foreground">{service.title}</h3>
                  <p className="mb-6 text-lg text-muted-foreground">{service.description}</p>
                  <div className="space-y-3">
                    {service.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
                        <span className="text-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={`rounded-2xl bg-muted/50 p-8 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="flex h-full items-center justify-center">
                    <div className="text-center">
                      <service.icon className="mx-auto mb-4 h-24 w-24 text-primary/20" />
                      <p className="text-lg font-semibold text-foreground">{service.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-padding bg-muted/30" id="industries">
        <div className="container-custom">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="mb-4 inline-block rounded-full bg-coral-light px-4 py-1.5 text-sm font-semibold text-accent">
              Industries We Serve
            </span>
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Expertise Across Multiple Sectors
            </h2>
            <p className="text-lg text-muted-foreground">
              We specialize in placing talented professionals across diverse industries.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <div key={industry.name} className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-coral-light">
                  <industry.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">{industry.name}</h3>
                <p className="text-sm text-muted-foreground">{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container-custom text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary-foreground sm:text-4xl">
            Ready to Find Your Staffing Solution?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/80">
            Contact us today to discuss your staffing needs and discover how we can help 
            your business thrive with the right talent.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button variant="hero" size="lg">
                Request Staff
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/employers">
              <Button variant="hero-outline" size="lg">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
