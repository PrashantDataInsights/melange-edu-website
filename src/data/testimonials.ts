export type Testimonial = {
  quote: string;
  name: string;
  course: string;
  university: string;
  country: string;
  service: string;
  verified: boolean;
};

/**
 * Add only genuine client testimonials here.
 *
 * Production pages render records with verified: true only. Keep university,
 * country and service details accurate, and do not add placeholder student
 * identities or inferred reviews.
 */
export const testimonials: Testimonial[] = [];
