import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  CheckCircle2, 
  Award, 
  Users, 
  Target, 
  Heart, 
  Lightbulb,
  ArrowRight 
} from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Integrity",
    description: "We operate with honesty and transparency in every interaction with clients and candidates.",
  },
  {
    icon: Users,
    title: "Partnership",
    description: "We build lasting relationships based on trust, understanding, and mutual success.",
  },
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for the highest standards in candidate quality and client satisfaction.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We continuously evolve our methods to meet the changing needs of the workforce.",
  },
];

const milestones = [
  { year: "2010", title: "Founded", description: "Pathfinder Staffing Inc. established in Brampton, Ontario" },
  { year: "2013", title: "First Expansion", description: "Opened Kitchener office to serve Waterloo Region" },
  { year: "2016", title: "Cambridge Office", description: "Extended reach with new Cambridge location" },
  { year: "2019", title: "Ottawa Launch", description: "Expanded to serve Canada's capital region" },
  { year: "2024", title: "15 Years Strong", description: "Celebrating 10,000+ successful placements" },
];

export default function AboutPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-hero py-20 lg:py-28">
        <div className="container-custom text-center">
          <span className="mb-4 inline-block rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium text-primary-foreground">
            About Pathfinder
          </span>
          <h1 className="mb-6 text-4xl font-bold text-primary-foreground sm:text-5xl lg:text-6xl">
            Your Trusted Staffing Partner
          </h1>
          <p className="mx-auto max-w-3xl text-xl text-primary-foreground/80">
            For over 15 years, Pathfinder Staffing Inc. has been connecting exceptional talent 
            with leading employers across Ontario. Our personalized approach sets us apart.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-8 shadow-card">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-light">
                <Target className="h-7 w-7 text-primary" />
              </div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Our Mission</h2>
              <p className="text-lg text-muted-foreground">
                To be the most trusted staffing partner in Ontario by delivering personalized, 
                high-quality workforce solutions that empower businesses to thrive and help 
                individuals build meaningful careers.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-8 shadow-card">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-coral-light">
                <Lightbulb className="h-7 w-7 text-accent" />
              </div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Our Vision</h2>
              <p className="text-lg text-muted-foreground">
                To transform the staffing industry by creating lasting connections between 
                employers and job seekers, fostering growth, opportunity, and success for 
                all parties we serve across Canada.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-4 inline-block rounded-full bg-coral-light px-4 py-1.5 text-sm font-semibold text-accent">
                What Sets Us Apart
              </span>
              <h2 className="mb-6 text-3xl font-bold text-foreground sm:text-4xl">
                A Women-Owned Business with a Personal Touch
              </h2>
              <p className="mb-6 text-lg text-muted-foreground">
                Pathfinder Staffing is proudly certified as a women-owned business, bringing 
                diverse perspectives and a commitment to inclusivity in everything we do. 
                Our leadership team understands that great staffing is about more than just 
                filling positions—it's about building relationships.
              </p>
              <div className="space-y-4">
                {[
                  "Personalized service from dedicated account managers",
                  "Deep understanding of local Ontario job markets",
                  "Rigorous screening process for quality candidates",
                  "Commitment to diversity and inclusion",
                  "Flexible solutions tailored to your needs",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-primary p-8 text-primary-foreground">
              <Award className="mb-6 h-16 w-16" />
              <h3 className="mb-4 text-2xl font-bold">Women-Owned Business Certified</h3>
              <p className="mb-6 text-primary-foreground/80">
                We're proud to be recognized as a certified women-owned business, 
                reflecting our commitment to diversity, equity, and inclusion in the workplace.
              </p>
              <div className="flex items-center gap-4 border-t border-primary-foreground/20 pt-6">
                <div>
                  <p className="text-3xl font-bold">15+</p>
                  <p className="text-sm text-primary-foreground/70">Years Experience</p>
                </div>
                <div className="h-12 w-px bg-primary-foreground/20" />
                <div>
                  <p className="text-3xl font-bold">10K+</p>
                  <p className="text-sm text-primary-foreground/70">Placements</p>
                </div>
                <div className="h-12 w-px bg-primary-foreground/20" />
                <div>
                  <p className="text-3xl font-bold">98%</p>
                  <p className="text-sm text-primary-foreground/70">Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="mb-4 inline-block rounded-full bg-teal-light px-4 py-1.5 text-sm font-semibold text-primary">
              Our Values
            </span>
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              The Principles That Guide Us
            </h2>
            <p className="text-lg text-muted-foreground">
              Our core values shape every interaction and decision we make.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="rounded-2xl border border-border bg-card p-6 text-center shadow-card">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-light">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="mb-4 inline-block rounded-full bg-coral-light px-4 py-1.5 text-sm font-semibold text-accent">
              Our Journey
            </span>
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              15 Years of Excellence
            </h2>
          </div>
          <div className="relative mx-auto max-w-4xl">
            <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border" />
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className={`relative mb-8 flex items-center ${index % 2 === 0 ? "justify-start" : "justify-end"}`}>
                <div className={`w-5/12 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8"}`}>
                  <div className="rounded-xl bg-card p-4 shadow-card">
                    <span className="text-sm font-bold text-accent">{milestone.year}</span>
                    <h3 className="text-lg font-semibold text-foreground">{milestone.title}</h3>
                    <p className="text-sm text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
                <div className="absolute left-1/2 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-primary" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container-custom text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary-foreground sm:text-4xl">
            Ready to Work with Us?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/80">
            Whether you're looking for your next career opportunity or need staffing solutions, 
            we're here to help you succeed.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button variant="hero" size="lg">
                Get in Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="hero-outline" size="lg">
                Explore Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
