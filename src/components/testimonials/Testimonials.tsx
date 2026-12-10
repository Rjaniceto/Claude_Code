import type { Testimonial as TestimonialType } from "@/components/types";
import Testimonial from "@/components/testimonials/Testimonial";

interface TestimonialsProps {
  testimonials: TestimonialType[];
  heading?: string;
}

export default function Testimonials({
  testimonials,
  heading = "O que dizem os tutores",
}: TestimonialsProps) {
  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background/50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight">{heading}</h2>
        </div>
        <ul className="space-y-8">
          {testimonials.map((testimonial) => (
            <Testimonial key={testimonial.name} testimonial={testimonial} />
          ))}
        </ul>
      </div>
    </section>
  );
}
