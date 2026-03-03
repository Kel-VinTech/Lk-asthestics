import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Shield, Award, Heart, Sparkles, CheckCircle2 } from "lucide-react";

const reasons = [
  { icon: Shield, title: "Licensed & Insured", desc: "Fully insured in beauty and aesthetics for your peace of mind." },
  { icon: Award, title: "20+ Years Experience", desc: "Two decades of dedicated service in the beauty industry." },
  { icon: Heart, title: "Friendly, Professional Care", desc: "A warm, welcoming environment where you always feel valued." },
  { icon: Sparkles, title: "Premium Products", desc: "We use only the highest quality products and equipment." },
];

const highlights = [
  "Strict hygiene and sanitisation protocols",
  "Trained and certified practitioners",
  "Latest equipment and techniques",
  "Personalised treatment consultations",
  "Comfortable, relaxing environment",
  "Affordable luxury for every client",
];

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-pink-soft py-20 lg:py-28">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <p className="text-primary uppercase tracking-[0.3em] text-sm font-semibold mb-3">About Us</p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">Your Beauty, Our Passion</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              With over 20 years of experience in the beauty industry, LK Aesthetics & Tanning has been Great Yarmouth's trusted destination for premium aesthetic treatments and tanning services.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-5xl font-bold">Why Choose LK</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map((r, i) => (
              <AnimatedSection key={r.title} delay={i * 0.1}>
                <div className="text-center p-6">
                  <div className="w-16 h-16 rounded-full bg-pink-soft flex items-center justify-center mx-auto mb-5">
                    <r.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-2">{r.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{r.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Our Standards */}
      <section className="py-20 bg-pink-soft">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <p className="text-primary uppercase tracking-[0.3em] text-sm font-semibold mb-3">Our Standards</p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Committed to Excellence</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                At LK Aesthetics & Tanning, we believe that everyone deserves to feel beautiful and confident. Our team is dedicated to providing the highest standard of care in a warm, professional environment.
              </p>
              <ul className="space-y-3">
                {highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="bg-card rounded-2xl aspect-square shadow-card border border-border/50 flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-primary/30" />
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <AnimatedSection>
        <section className="bg-charcoal py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-heading text-3xl font-bold text-primary-foreground mb-4">Experience the Difference</h2>
            <p className="text-primary-foreground/70 mb-8">Book your treatment today and see why our clients keep coming back.</p>
            <a href="/booking" className="inline-block bg-primary text-primary-foreground px-10 py-4 rounded-full text-sm font-bold hover:opacity-90 transition-opacity uppercase tracking-wide">
              Book Now
            </a>
          </div>
        </section>
      </AnimatedSection>
    </Layout>
  );
}
