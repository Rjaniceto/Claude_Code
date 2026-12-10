export interface Testimonial {
  name: string;
  text: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface ContactFieldError {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}
