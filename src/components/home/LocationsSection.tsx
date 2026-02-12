import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight } from "lucide-react";

const locations = [
  {
    city: "Brampton",
    address: "2 County Court Blvd, Suite 400",
    phone: "647-660-1508",
    email: "brampton@pathfinderstaffing.ca",
  },
  {
    city: "Kitchener",
    address: "305 King Street West, Suite 200",
    phone: "519-513-1058",
    email: "kitchener@pathfinderstaffing.ca",
  },
  {
    city: "Cambridge",
    address: "73 Water Street North, Suite 100",
    phone: "519-513-1058",
    email: "cambridge@pathfinderstaffing.ca",
  },
  {
    city: "Ottawa",
    address: "343 Preston Street, Suite 1100",
    phone: "613-366-1872",
    email: "ottawa@pathfinderstaffing.ca",
  },
];

export function LocationsSection() {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-teal-light px-4 py-1.5 text-sm font-semibold text-primary">
            Our Locations
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            Serving Communities Across Ontario
          </h2>
          <p className="text-lg text-muted-foreground">
            With four convenient locations, we're always nearby to provide personalized 
            staffing solutions and local market expertise.
          </p>
        </div>

        {/* Locations Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {locations.map((location) => (
            <div
              key={location.city}
              className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-coral-light transition-colors group-hover:bg-accent">
                <MapPin className="h-6 w-6 text-accent transition-colors group-hover:text-accent-foreground" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">{location.city}, ON</h3>
              <p className="mb-4 text-sm text-muted-foreground">{location.address}</p>
              <div className="space-y-2">
                <a
                  href={`tel:${location.phone.replace(/-/g, "")}`}
                  className="block text-sm font-medium text-primary hover:underline"
                >
                  {location.phone}
                </a>
                <a
                  href={`mailto:${location.email}`}
                  className="block text-sm text-muted-foreground hover:text-primary"
                >
                  {location.email}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link to="/contact">
            <Button size="lg">
              Find Your Nearest Office
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
