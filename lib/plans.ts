export type Plan = { id: string; name: string; price: number; blurb: string; resolutions: string; features: string[]; link: string; featured?: boolean };
export const plans: Plan[] = [
  { id: "starter", name: "Starter", price: 47, blurb: "For small teams launching their first AI support agent.", resolutions: "1,000 AI resolutions / mo", link: "https://selar.com/47plan?currency=USD",
    features: ["1 AI agent on chat", "Knowledge base training", "Email channel", "Basic analytics", "Email support"] },
  { id: "growth", name: "Growth", price: 57, blurb: "For growing teams automating across more channels.", resolutions: "5,000 AI resolutions / mo", link: "https://selar.com/57plan?currency=USD", featured: true,
    features: ["Up to 3 AI agents", "Chat, email and voice", "Coaching and process builder", "Advanced reporting", "Priority support"] },
  { id: "scale", name: "Scale", price: 97, blurb: "For high-volume teams that need depth and control.", resolutions: "20,000 AI resolutions / mo", link: "https://selar.com/97plan?currency=USD",
    features: ["Unlimited AI agents", "All channels + multilingual", "Custom integrations", "Audit logs and safety controls", "Dedicated success manager"] },
];
export const limits: Record<string, number> = { free: 50, starter: 1000, growth: 5000, scale: 20000 };
