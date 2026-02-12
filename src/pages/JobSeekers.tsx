import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { 
  Search,
  MapPin,
  Briefcase,
  Clock,
  ArrowRight,
  CheckCircle2,
  FileText,
  Users,
  TrendingUp,
  Star
} from "lucide-react";
import { useState } from "react";

const jobCategories = [
  { name: "Office & Administrative", count: 45, icon: Briefcase },
  { name: "General Labour", count: 78, icon: Users },
  { name: "Industrial & Manufacturing", count: 62, icon: TrendingUp },
  { name: "IT & Technology", count: 34, icon: Search },
  { name: "Customer Service", count: 28, icon: Star },
  { name: "Logistics & Warehouse", count: 51, icon: Clock },
];

const featuredJobs = [
  {
    title: "Administrative Assistant",
    company: "Leading Financial Services",
    location: "Brampton, ON",
    type: "Temp-to-Hire",
    salary: "$22-25/hr",
    posted: "2 days ago",
  },
  {
    title: "Warehouse Associate",
    company: "Distribution Center",
    location: "Kitchener, ON",
    type: "Temporary",
    salary: "$18-20/hr",
    posted: "1 day ago",
  },
  {
    title: "Machine Operator",
    company: "Manufacturing Company",
    location: "Cambridge, ON",
    type: "Permanent",
    salary: "$24-28/hr",
    posted: "3 days ago",
  },
  {
    title: "IT Support Specialist",
    company: "Tech Company",
    location: "Ottawa, ON",
    type: "Contract",
    salary: "$30-35/hr",
    posted: "Today",
  },
];

const benefits = [
  "Access to exclusive job opportunities",
  "Free resume review and optimization",
  "Career coaching and interview prep",
  "Weekly pay for temporary positions",
  "Health benefits for eligible workers",
  "Training and skill development",
];

export default function JobSeekersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");

  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-hero py-20 lg:py-28">
        <div className="container-custom">
          <div className="mx-auto max-w-4xl text-center">
            <span className="mb-4 inline-block rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium text-primary-foreground">
              For Job Seekers
            </span>
            <h1 className="mb-6 text-4xl font-bold text-primary-foreground sm:text-5xl lg:text-6xl">
              Find Your Next Career Opportunity
            </h1>
            <p className="mb-8 text-xl text-primary-foreground/80">
              Browse hundreds of open positions across Ontario. From temporary assignments 
              to permanent careers, we'll help you find the perfect fit.
            </p>

            {/* Search Box */}
            <div className="mx-auto max-w-3xl rounded-2xl bg-card p-4 shadow-xl">
              <div className="flex flex-col gap-4 sm:flex-row">
                <div className="flex flex-1 items-center gap-2 rounded-xl bg-muted px-4">
                  <Search className="h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Job title or keyword"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="border-0 bg-transparent focus-visible:ring-0"
                  />
                </div>
                <div className="flex flex-1 items-center gap-2 rounded-xl bg-muted px-4">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="City or region"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="border-0 bg-transparent focus-visible:ring-0"
                  />
                </div>
                <Button variant="hero" size="lg" className="sm:w-auto">
                  Search Jobs
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Categories */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="mb-4 inline-block rounded-full bg-teal-light px-4 py-1.5 text-sm font-semibold text-primary">
              Browse by Category
            </span>
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Explore Job Categories
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {jobCategories.map((category) => (
              <button
                key={category.name}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-6 text-left shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-teal-light transition-colors group-hover:bg-primary">
                  <category.icon className="h-7 w-7 text-primary transition-colors group-hover:text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.count} open positions</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="mb-12 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <h2 className="text-3xl font-bold text-foreground">Featured Jobs</h2>
              <p className="text-muted-foreground">Hot opportunities waiting for you</p>
            </div>
            <Button variant="outline">
              View All Jobs
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {featuredJobs.map((job, index) => (
              <div key={index} className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{job.title}</h3>
                    <p className="text-muted-foreground">{job.company}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                    job.type === "Permanent" ? "bg-success-light text-success" :
                    job.type === "Temporary" ? "bg-coral-light text-accent" :
                    "bg-teal-light text-primary"
                  }`}>
                    {job.type}
                  </span>
                </div>
                <div className="mb-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="h-4 w-4" />
                    {job.salary}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {job.posted}
                  </span>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  Apply Now
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submit Resume */}
      <section className="section-padding bg-background" id="submit-resume">
        <div className="container-custom">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-4 inline-block rounded-full bg-coral-light px-4 py-1.5 text-sm font-semibold text-accent">
                Get Started
              </span>
              <h2 className="mb-6 text-3xl font-bold text-foreground sm:text-4xl">
                Submit Your Resume
              </h2>
              <p className="mb-6 text-lg text-muted-foreground">
                Register with Pathfinder Staffing to access exclusive job opportunities. 
                Our recruiters will match your skills and experience with the perfect position.
              </p>
              <div className="mb-8 space-y-3">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact">
                <Button size="lg">
                  <FileText className="mr-2 h-5 w-5" />
                  Submit Your Resume
                </Button>
              </Link>
            </div>
            <div className="rounded-2xl bg-muted/50 p-8">
              <h3 className="mb-6 text-xl font-semibold text-foreground">Quick Application</h3>
              <form className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input placeholder="First Name" />
                  <Input placeholder="Last Name" />
                </div>
                <Input type="email" placeholder="Email Address" />
                <Input type="tel" placeholder="Phone Number" />
                <Input placeholder="Desired Position / Job Title" />
                <div className="rounded-xl border-2 border-dashed border-border bg-card p-8 text-center">
                  <FileText className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Drag & drop your resume or <span className="text-primary">browse</span>
                  </p>
                  <p className="text-xs text-muted-foreground">PDF, DOC, DOCX (Max 5MB)</p>
                </div>
                <Button className="w-full" size="lg">
                  Submit Application
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container-custom text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary-foreground sm:text-4xl">
            Can't Find What You're Looking For?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/80">
            Let us help! Contact our team and we'll work with you to find the perfect opportunity.
          </p>
          <Link to="/contact">
            <Button variant="hero" size="lg">
              Contact a Recruiter
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
