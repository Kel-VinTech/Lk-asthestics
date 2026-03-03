import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import heroImage from "@/assets/hero-salon.jpg";
import { Sparkles, Sun, Syringe, Heart, Scissors, SprayCan, Phone, MapPin, Star } from "lucide-react";

const services = [
  { icon: Sun, title: "Sunbeds", desc: "Powerful commercial sunbeds for the perfect glow" },
  { icon: Syringe, title: "Dermal Fillers", desc: "Premium lip and facial fillers by trained professionals" },
  { icon: Heart, title: "Facials", desc: "Luxury facials and chemical peels for radiant skin" },
  { icon: Sparkles, title: "Lashes & Brows", desc: "Lash lifts, tints, and brow shaping" },
  { icon: Scissors, title: "Waxing", desc: "Full body waxing services for smooth, lasting results" },
  { icon: SprayCan, title: "Spray Tans", desc: "Professional spray tans for a flawless finish" },
];

const testimonials = [
  { name: "Sophie R.", text: "Absolutely love LK Aesthetics! The fillers look so natural and the staff are so welcoming. Wouldn't go anywhere else!", rating: 5 },
  { name: "Emma T.", text: "Best sunbeds in Great Yarmouth by far. Always clean, always a warm welcome. Highly recommend!", rating: 5 },
  { name: "Rachel M.", text: "Had my first facial here and it was incredible. My skin has never looked better. Will definitely be coming back!", rating: 5 },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="LK Aesthetics luxury salon interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-transparent" />
        </div>
        <div className="relative container mx-auto px-4 py-20">
          <AnimatedSection>
            <p className="text-pink-glow uppercase tracking-[0.3em] text-sm font-semibold mb-4">Great Yarmouth</p>
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight max-w-2xl">
              Luxury Aesthetics <span className="text-gradient-pink">&</span> Tanning
            </h1>
            <p className="mt-6 text-primary-foreground/80 text-lg max-w-xl leading-relaxed">
              Insured in Beauty & Aesthetics • Powerful sunbeds • Professional treatments
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="/booking" className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity tracking-wide uppercase">
                Book Now
              </a>
              <a href="/pricing" className="border-2 border-primary-foreground/50 text-primary-foreground px-8 py-4 rounded-full text-sm font-semibold hover:bg-primary-foreground/10 transition-colors tracking-wide uppercase">
                View Prices
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Popular Services */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary uppercase tracking-[0.3em] text-sm font-semibold mb-3">What We Offer</p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">Popular Services</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <AnimatedSection key={s.title} delay={i * 0.1}>
                <a href="/services" className="group block bg-card rounded-2xl p-8 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border border-border/50">
                  <div className="w-14 h-14 rounded-xl bg-pink-soft flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <s.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                </a>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* March Deals Banner */}
      <AnimatedSection>
        <section className="bg-gradient-to-r from-primary to-pink-glow py-16">
          <div className="container mx-auto px-4 text-center">
            <Sparkles className="w-8 h-8 text-primary-foreground mx-auto mb-4" />
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">March Deals</h2>
            <p className="text-primary-foreground/90 text-lg mb-8 max-w-lg mx-auto">
              Exclusive offers this month — sunbed courses, fillers, facials and more at unbeatable prices.
            </p>
            <a href="/deals" className="inline-block bg-primary-foreground text-primary px-10 py-4 rounded-full text-sm font-bold hover:opacity-90 transition-opacity uppercase tracking-wide">
              View March Deals
            </a>
          </div>
        </section>
      </AnimatedSection>

      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-pink-soft">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary uppercase tracking-[0.3em] text-sm font-semibold mb-3">Testimonials</p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">What Our Clients Say</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <AnimatedSection key={t.name} delay={i * 0.1}>
                <div className="bg-card rounded-2xl p-8 shadow-card border border-border/50">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                  <p className="font-heading font-semibold">{t.name}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Location + Contact */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <p className="text-primary uppercase tracking-[0.3em] text-sm font-semibold mb-3">Find Us</p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Visit Our Salon</h2>
              <div className="space-y-4 text-muted-foreground">
                <p className="flex items-start gap-3"><MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" /> 26 Northgate Street, Great Yarmouth, United Kingdom</p>
                <p className="flex items-center gap-3"><Phone className="w-5 h-5 text-primary shrink-0" /> <a href="tel:+441493738333" className="hover:text-primary transition-colors">+44 1493 738333</a></p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="tel:+441493738333" className="bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity">
                  <Phone className="w-4 h-4 inline mr-2" />Call Now
                </a>
                <a href="https://maps.google.com/?q=26+Northgate+Street+Great+Yarmouth" target="_blank" rel="noopener noreferrer" className="border-2 border-primary text-primary px-6 py-3 rounded-full text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors">
                  Get Directions
                </a>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="rounded-2xl overflow-hidden shadow-card h-80">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2428.5!2d1.7268!3d52.6109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d9f22ad0f43d1f%3A0x0!2s26+Northgate+Street+Great+Yarmouth!5e0!3m2!1sen!2suk!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="LK Aesthetics location"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <AnimatedSection>
        <section className="bg-charcoal py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to book?
            </h2>
            <p className="text-primary-foreground/70 text-lg mb-8">Secure your slot in minutes.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/booking" className="bg-primary text-primary-foreground px-10 py-4 rounded-full text-sm font-bold hover:opacity-90 transition-opacity uppercase tracking-wide">
                Book Now
              </a>
              <a href="tel:+441493738333" className="border-2 border-primary-foreground/50 text-primary-foreground px-10 py-4 rounded-full text-sm font-bold hover:bg-primary-foreground/10 transition-colors uppercase tracking-wide">
                Call Us
              </a>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </Layout>
  );
}
