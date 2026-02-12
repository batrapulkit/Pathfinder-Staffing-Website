import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    id: 1,
    content: "Pathfinder Staffing transformed our hiring process. Their team understood our culture and consistently delivered candidates who exceeded expectations. We've reduced our time-to-hire by 40%.",
    author: "Sarah Mitchell",
    role: "HR Director",
    company: "TechVentures Inc.",
    rating: 5,
    type: "employer",
  },
  {
    id: 2,
    content: "I was struggling to find work in my field after relocating to Ontario. Pathfinder not only found me a great position but also provided career coaching that helped me succeed in my new role.",
    author: "Michael Chen",
    role: "Project Manager",
    company: "Manufacturing Sector",
    rating: 5,
    type: "candidate",
  },
  {
    id: 3,
    content: "The personalized attention we receive is unmatched. Our account manager knows our business inside and out, making every placement seamless. Highly recommend!",
    author: "Jennifer Thompson",
    role: "Operations Manager",
    company: "LogiFlow Solutions",
    rating: 5,
    type: "employer",
  },
  {
    id: 4,
    content: "Within two weeks of registering with Pathfinder, I landed a temp-to-hire position that turned into my dream job. Their team genuinely cares about matching you with the right opportunity.",
    author: "David Rodriguez",
    role: "Administrative Coordinator",
    company: "Healthcare Industry",
    rating: 5,
    type: "candidate",
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-coral-light px-4 py-1.5 text-sm font-semibold text-accent">
            Success Stories
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            What Our Clients & Candidates Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it – hear from the employers and job seekers 
            who have experienced the Pathfinder difference.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative mx-auto max-w-4xl">
          <div className="overflow-hidden rounded-2xl bg-muted/50 p-8 sm:p-12">
            <Quote className="mb-6 h-12 w-12 text-primary/20" />
            
            <div className="min-h-[200px]">
              <p className="mb-8 text-xl leading-relaxed text-foreground sm:text-2xl">
                "{testimonials[activeIndex].content}"
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
                    {testimonials[activeIndex].author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonials[activeIndex].author}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonials[activeIndex].role}, {testimonials[activeIndex].company}
                    </p>
                  </div>
                </div>
                
                <div className="hidden items-center gap-1 sm:flex">
                  {Array.from({ length: testimonials[activeIndex].rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
              </div>
            </div>

            {/* Badge */}
            <div className="mt-6">
              <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                testimonials[activeIndex].type === "employer" 
                  ? "bg-teal-light text-primary" 
                  : "bg-coral-light text-accent"
              }`}>
                {testimonials[activeIndex].type === "employer" ? "Employer" : "Candidate"}
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 w-2 rounded-full transition-all ${
                    index === activeIndex 
                      ? "w-8 bg-primary" 
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 gap-6 rounded-2xl bg-primary p-8 text-primary-foreground sm:grid-cols-4">
          <div className="text-center">
            <p className="text-3xl font-bold sm:text-4xl">98%</p>
            <p className="text-sm text-primary-foreground/70">Client Satisfaction</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold sm:text-4xl">10K+</p>
            <p className="text-sm text-primary-foreground/70">Successful Placements</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold sm:text-4xl">500+</p>
            <p className="text-sm text-primary-foreground/70">Partner Companies</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold sm:text-4xl">15+</p>
            <p className="text-sm text-primary-foreground/70">Years in Business</p>
          </div>
        </div>
      </div>
    </section>
  );
}
