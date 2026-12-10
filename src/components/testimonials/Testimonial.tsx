import type { Testimonial } from "@/components/types";

interface TestimonialProps {
  testimonial: Testimonial;
}

export default function Testimonial({ testimonial }: TestimonialProps) {
  return (
    <li className="p-6 rounded-xl border bg-background">
      <blockquote className="text-lg leading-relaxed text-foreground/90">
        &ldquo;{testimonial.text}&rdquo;
      </blockquote>
      <p className="mt-4 text-sm font-medium">— {testimonial.name}</p>
    </li>
  );
}
