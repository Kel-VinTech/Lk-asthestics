import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Sparkles, Tag } from "lucide-react";

const deals = [
  { title: "60 Min Sunbed Course", price: "£25", was: "£32" },
  { title: "120 Min Sunbed Course", price: "£45", was: "£60" },
  { title: "Weekly Sunbed (up to 9 mins/day)", price: "£20", was: "" },
  { title: "Dermal Fillers 1ml", price: "£120", was: "£160" },
  { title: "Bring a Bestie — 1ml each", price: "£100 each", was: "" },
  { title: "Korean Lash Lift", price: "£30", was: "" },
  { title: "Dermaplane Facial", price: "£35", was: "" },
  { title: "B12 Injection", price: "£25", was: "£35" },
  { title: "Vitamin C Injection", price: "£30", was: "£35" },
  { title: "Vitamin D Injection", price: "£30", was: "£35" },
  { title: "Brow Wax & Tint", price: "£12.50", was: "" },
  { title: "Spray Tan", price: "£25", was: "" },
];

export default function Deals() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-pink-glow to-primary py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 20 }).map((_, i) => (
            <Sparkles key={i} className="absolute text-primary-foreground" style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${16 + Math.random() * 24}px`,
              opacity: 0.3 + Math.random() * 0.7,
            }} />
          ))}
        </div>
        <div className="container mx-auto px-4 text-center relative">
          <AnimatedSection>
            <Tag className="w-10 h-10 text-primary-foreground mx-auto mb-4" />
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary-foreground mb-4">March Deals</h1>
            <p className="text-primary-foreground/90 text-lg max-w-xl mx-auto">
              Exclusive offers for March — treat yourself to luxury for less. Limited time only!
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {deals.map((deal, i) => (
              <AnimatedSection key={deal.title} delay={i * 0.05}>
                <div className="bg-card rounded-2xl p-6 shadow-card border border-border/50 text-center hover:shadow-elevated transition-shadow">
                  <Sparkles className="w-6 h-6 text-primary mx-auto mb-3" />
                  <h3 className="font-heading text-lg font-semibold mb-2">{deal.title}</h3>
                  <p className="text-2xl font-heading font-bold text-primary">{deal.price}</p>
                  {deal.was && (
                    <p className="text-xs text-muted-foreground mt-1 line-through">{deal.was}</p>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection>
            <div className="text-center mt-16">
              <p className="text-muted-foreground mb-6">Don't miss out — book your March deal today!</p>
              <a href="/booking" className="bg-primary text-primary-foreground px-10 py-4 rounded-full text-sm font-bold hover:opacity-90 transition-opacity uppercase tracking-wide">
                Book March Deal
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
}
