import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Sun, Syringe, Heart, Sparkles, Scissors, SprayCan, Droplets, Pill, HandMetal } from "lucide-react";

const categories = [
  { icon: Sun, title: "Sunbeds", desc: "Commercial-grade sunbeds for a safe, even tan. Multiple session lengths available.", anchor: "sunbeds" },
  { icon: Syringe, title: "Aesthetics", desc: "Dermal fillers, anti-wrinkle injections, skin boosters — expertly administered.", anchor: "aesthetics" },
  { icon: Heart, title: "Facials & Skincare", desc: "Classic to luxury facials, dermaplaning, chemical peels, and mesotherapy.", anchor: "facials" },
  { icon: Sparkles, title: "Lashes & Brows", desc: "Lash lifts, tints, party lashes, brow shaping and tinting.", anchor: "eye-treatments" },
  { icon: Scissors, title: "Waxing", desc: "Full body waxing — brows, upper lip, bikini, legs, and more.", anchor: "waxing" },
  { icon: HandMetal, title: "Massage", desc: "Relaxing massage treatments to unwind and rejuvenate.", anchor: "facials" },
  { icon: Pill, title: "Vitamin Shots", desc: "B12, Vitamin C, Vitamin D injections and hay fever shots.", anchor: "vitamin-shots" },
  { icon: SprayCan, title: "Spray Tans", desc: "Professional spray tanning for a natural, streak-free glow.", anchor: "spray-tans" },
  { icon: Droplets, title: "Pedicures", desc: "Luxurious pedicures with gel overlay for perfectly polished toes.", anchor: "pedicures" },
];

export default function Services() {
  return (
    <Layout>
      <section className="bg-pink-soft py-20 lg:py-28">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <p className="text-primary uppercase tracking-[0.3em] text-sm font-semibold mb-3">Our Services</p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">Treatments & Services</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From tanning to aesthetics, we offer a full range of premium beauty treatments.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((c, i) => (
              <AnimatedSection key={c.title} delay={i * 0.08}>
                <div className="bg-card rounded-2xl p-8 shadow-card border border-border/50 h-full flex flex-col">
                  <div className="w-14 h-14 rounded-xl bg-pink-soft flex items-center justify-center mb-5">
                    <c.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-3">{c.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">{c.desc}</p>
                  <div className="flex gap-3">
                    <a href={`/pricing#${c.anchor}`} className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-xs font-semibold hover:opacity-90 transition-opacity uppercase tracking-wide">
                      See Prices
                    </a>
                    <a href="/booking" className="border border-primary text-primary px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-primary hover:text-primary-foreground transition-colors uppercase tracking-wide">
                      Book
                    </a>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <AnimatedSection>
        <section className="bg-charcoal py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-heading text-3xl font-bold text-primary-foreground mb-4">Not Sure What You Need?</h2>
            <p className="text-primary-foreground/70 mb-8">Get in touch and we'll help you find the perfect treatment.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/booking" className="bg-primary text-primary-foreground px-10 py-4 rounded-full text-sm font-bold hover:opacity-90 transition-opacity uppercase tracking-wide">Book a Consultation</a>
              <a href="/contact" className="border-2 border-primary-foreground/50 text-primary-foreground px-10 py-4 rounded-full text-sm font-bold hover:bg-primary-foreground/10 transition-colors uppercase tracking-wide">Contact Us</a>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </Layout>
  );
}
