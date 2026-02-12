import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const locations = [
  { city: "Brampton", address: "2 County Court Blvd, Suite 400", phone: "647-660-1508", email: "brampton@pathfinderstaffing.ca" },
  { city: "Kitchener", address: "305 King Street West, Suite 200", phone: "519-513-1058", email: "kitchener@pathfinderstaffing.ca" },
  { city: "Cambridge", address: "73 Water Street North, Suite 100", phone: "519-513-1058", email: "cambridge@pathfinderstaffing.ca" },
  { city: "Ottawa", address: "343 Preston Street, Suite 1100", phone: "613-366-1872", email: "ottawa@pathfinderstaffing.ca" },
];

export default function ContactPage() {
  return (
    <Layout>
      <section className="gradient-hero py-20 lg:py-28">
        <div className="container-custom text-center">
          <h1 className="mb-6 text-4xl font-bold text-primary-foreground sm:text-5xl">Contact Us</h1>
          <p className="mx-auto max-w-2xl text-xl text-primary-foreground/80">
            Ready to find your next opportunity or hire top talent? Get in touch with our team.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 text-2xl font-bold text-foreground">Send Us a Message</h2>
              <form className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input placeholder="First Name" />
                  <Input placeholder="Last Name" />
                </div>
                <Input type="email" placeholder="Email Address" />
                <Input type="tel" placeholder="Phone Number" />
                <select className="w-full rounded-lg border border-input bg-background px-4 py-3">
                  <option>I'm looking for a job</option>
                  <option>I'm looking to hire</option>
                  <option>General inquiry</option>
                </select>
                <Textarea placeholder="Your Message" rows={5} />
                <Button size="lg" className="w-full">Send Message</Button>
              </form>
            </div>
            <div>
              <h2 className="mb-6 text-2xl font-bold text-foreground">Our Locations</h2>
              <div className="space-y-6">
                {locations.map((loc) => (
                  <div key={loc.city} className="rounded-xl border border-border bg-card p-6">
                    <h3 className="mb-2 text-lg font-semibold text-foreground">{loc.city}, ON</h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p className="flex items-center gap-2"><MapPin className="h-4 w-4" />{loc.address}</p>
                      <p className="flex items-center gap-2"><Phone className="h-4 w-4" />{loc.phone}</p>
                      <p className="flex items-center gap-2"><Mail className="h-4 w-4" />{loc.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
