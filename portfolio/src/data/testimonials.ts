export interface Testimonial {
  id: string;
  quote: string;
  quoteAr?: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  metric: string;
  metricLabel: string;
  project: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "asian-taste",
    quote:
      "The WhatsApp ordering system completely transformed how we handle dine-in and takeaway. Customers love it and our staff actually has time to serve people now. The Arabic menu looks exactly right.",
    quoteAr:
      "نظام الطلب عبر واتساب غيّر طريقة عملنا تماماً. العملاء يحبونه والقائمة العربية تبدو احترافية.",
    author: "Restaurant Manager",
    role: "Operations Lead",
    company: "Asian Taste Restaurant",
    initials: "AT",
    metric: "3x",
    metricLabel: "Faster Order Processing",
    project: "orderflow",
  },
  {
    id: "promptifill-user",
    quote:
      "Finally an AI tool that understands Arabic marketing context. PromptiFill generates prompts that actually work for our Saudi audience — not just translated Western content that misses the culture entirely.",
    author: "Marketing Director",
    role: "Digital Marketing Lead",
    company: "GCC Brand Agency",
    initials: "MK",
    metric: "10+",
    metricLabel: "Prompt Categories",
    project: "promptifill",
  },
  {
    id: "company-saas-user",
    quote:
      "The multi-tenant SaaS he built handles our entire company operations. Role-based access, AI employees, Arabic RTL — it's exactly what we needed and couldn't find anywhere in the existing market.",
    author: "Operations Lead",
    role: "COO",
    company: "GCC Enterprise Client",
    initials: "SR",
    metric: "∞",
    metricLabel: "Scalability Built In",
    project: "company-saas",
  },
];
