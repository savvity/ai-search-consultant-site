export interface Service {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  icon: string;
}

export const services: Service[] = [
  {
    slug: 'expert-led-ai-search',
    name: 'Expert-Led AI Search Strategy',
    shortDescription: 'Senior consultants craft your AI search visibility strategy from first principles.',
    description: 'Our senior AI search consultants analyse how ChatGPT, Perplexity, and Google AI Overviews source and surface information in your industry. We build a tailored strategy that positions your brand as the authoritative answer to your customers most important questions, delivering sustained visibility across every AI search platform.',
    icon: 'ph:brain',
  },
  {
    slug: 'proven-visibility-gains',
    name: 'Proven Visibility Gains',
    shortDescription: 'Measurable increases in AI search citations, brand mentions, and discovery traffic.',
    description: 'We track exactly how often AI systems cite your brand, recommend your services, and surface your content to potential customers. Every engagement includes a clear baseline, monthly citation tracking, and transparent reporting so you can see exactly how your AI search presence is growing and what it means for your pipeline.',
    icon: 'ph:chart-line-up',
  },
  {
    slug: 'real-business-results',
    name: 'Real Business Results',
    shortDescription: 'AI search optimisation tied directly to leads, revenue, and customer acquisition.',
    description: 'Unlike traditional SEO metrics, we tie every AI search improvement to what matters: qualified leads, booked calls, and new customers. Our engagements are designed around your commercial goals, so every strategy decision traces back to measurable business outcomes rather than abstract ranking positions or traffic numbers.',
    icon: 'ph:lightning-fill',
  },
];
