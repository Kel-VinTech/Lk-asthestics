import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";

const sections = [
  { id: "march-deals", label: "March Deals" },
  { id: "sunbeds", label: "Sunbeds" },
  { id: "anti-wrinkle", label: "Anti-Wrinkle" },
  { id: "dermal-fillers", label: "Dermal Fillers" },
  { id: "aesthetics", label: "Aesthetics" },
  { id: "facials", label: "Facials" },
  { id: "eye-treatments", label: "Eye Treatments" },
  { id: "waxing", label: "Waxing" },
  { id: "pedicures", label: "Pedicures" },
  { id: "spray-tans", label: "Spray Tans" },
  { id: "vitamin-shots", label: "Vitamin Shots" },
];

interface PriceItem {
  name: string;
  price: string;
}

interface PriceSectionProps {
  id: string;
  title: string;
  items: PriceItem[];
  note?: string;
}

function PriceSection({ id, title, items, note }: PriceSectionProps) {
  return (
    <AnimatedSection>
      <div id={id} className="scroll-mt-28 mb-16">
        <h2 className="font-heading text-2xl md:text-3xl font-bold mb-6 pb-3 border-b-2 border-primary/30">{title}</h2>
        <div className="space-y-0">
          {items.map((item, i) => (
            <div key={i} className={`flex justify-between items-baseline py-3 ${i < items.length - 1 ? 'border-b border-border/50' : ''}`}>
              <span className="text-sm md:text-base pr-4">{item.name}</span>
              <span className="font-heading font-semibold text-primary whitespace-nowrap">{item.price}</span>
            </div>
          ))}
        </div>
        {note && <p className="mt-4 text-xs text-muted-foreground italic">{note}</p>}
      </div>
    </AnimatedSection>
  );
}

export default function Pricing() {
  return (
    <Layout>
      <section className="bg-pink-soft py-20 lg:py-28">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <p className="text-primary uppercase tracking-[0.3em] text-sm font-semibold mb-3">Our Prices</p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">Price List</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Transparent, competitive pricing for all our treatments.</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Section nav */}
      <div className="sticky top-[73px] z-40 bg-background/95 backdrop-blur-md border-b border-border py-3 overflow-x-auto">
        <div className="container mx-auto px-4 flex gap-3 min-w-max">
          {sections.map(s => (
            <a key={s.id} href={`#${s.id}`} className="text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-full border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors whitespace-nowrap">
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">

          <PriceSection id="march-deals" title="⭐ March Deals — Sunbed Offers" items={[
            { name: "60 minute sunbed course", price: "£25" },
            { name: "120 minute sunbed course", price: "£45" },
            { name: "Weekly (up to 9 mins per day)", price: "£20" },
          ]} />

          <PriceSection id="sunbeds" title="Sunbeds" items={[
            { name: "3 minutes", price: "£3" },
            { name: "6 minutes", price: "£5.50" },
            { name: "9 minutes", price: "£7" },
            { name: "12 minutes", price: "£9" },
            { name: "15 minutes", price: "£11" },
            { name: "60 minute course", price: "£32" },
            { name: "90 minute course", price: "£45" },
            { name: "120 minute course", price: "£60" },
          ]} note="All courses must be used within 3 months of purchase." />

          <PriceSection id="anti-wrinkle" title="Anti-Wrinkle" items={[
            { name: "1 area", price: "£130" },
            { name: "2 areas", price: "£170" },
            { name: "3 areas", price: "£210" },
            { name: "Lip flip", price: "£60" },
            { name: "Pebble chin", price: "£60" },
            { name: "Nose tip-lift", price: "£60" },
            { name: "Down turned smile", price: "£60" },
            { name: "Smokers lines", price: "£60" },
            { name: "Jawline slimming", price: "£150" },
            { name: "Brow lift", price: "£150" },
            { name: "Teeth grinding", price: "£150" },
            { name: "Hyperhydrosis (underarm sweating)", price: "£320" },
          ]} note="Price includes 2 week top up." />

          <PriceSection id="dermal-fillers" title="Dermal Fillers" items={[
            { name: "Revolax Lip Filler 0.5ml", price: "£100" },
            { name: "Revolax Lip Filler 1ml", price: "£160" },
            { name: "Juvederm Lip Filler 0.5ml", price: "£130" },
            { name: "Juvederm Lip Filler 1ml", price: "£180" },
            { name: "Chin filler 0.5ml", price: "£130" },
            { name: "Chin filler 1ml", price: "£160" },
            { name: "Filler dissolving", price: "£100" },
            { name: "Cheek fillers 1ml", price: "£160" },
            { name: "Cheek fillers 2ml", price: "£250" },
            { name: "Cheek fillers 3ml", price: "£350" },
            { name: "Jaw fillers 1ml", price: "£160" },
            { name: "Jaw fillers 2ml", price: "£250" },
            { name: "Jaw fillers 3ml", price: "£350" },
            { name: "Nasolabial folds 1ml", price: "£160" },
            { name: "Nasolabial folds 2ml", price: "£250" },
          ]} note="Contour packages available on request. Other fillers available on request." />

          <PriceSection id="aesthetics" title="Aesthetics — March Deals" items={[
            { name: "Dermal fillers 1ml", price: "£120" },
            { name: "Bring a bestie — 1ml each", price: "£100 each" },
            { name: "Korean lash lift", price: "£30" },
            { name: "Dermaplane facial", price: "£35" },
            { name: "B12 injection", price: "£25" },
            { name: "Vitamin C injection", price: "£30" },
            { name: "Vitamin D injection", price: "£30" },
            { name: "Brow wax & tint", price: "£12.50" },
            { name: "Spray tan", price: "£25" },
          ]} />

          <PriceSection id="facials" title="Facials" items={[
            { name: "Classic facial", price: "£25" },
            { name: "Luxury facial", price: "£30" },
            { name: "Deep cleansing (including extraction)", price: "£30" },
            { name: "Aromatherapy facial", price: "£35" },
            { name: "Chemical peel", price: "£75" },
            { name: "Course of 6 peels", price: "£350" },
            { name: "Mesotherapy", price: "from £40" },
          ]} />

          <PriceSection id="eye-treatments" title="Eye Treatments" items={[
            { name: "Party lashes", price: "£20" },
            { name: "Lash tint", price: "£10" },
            { name: "Lash lift & tint", price: "£30" },
            { name: "Brow tint", price: "£10" },
            { name: "Lash & brow tint", price: "£18" },
            { name: "Brow reshape", price: "£12" },
          ]} />

          <PriceSection id="waxing" title="Waxing" items={[
            { name: "Brow wax", price: "£8" },
            { name: "Upper lip", price: "£6" },
            { name: "Chin wax", price: "£7" },
            { name: "Bikini wax", price: "£10" },
            { name: "Full leg", price: "£22" },
            { name: "Half leg", price: "£15" },
            { name: "Under arm", price: "£10" },
          ]} />

          <PriceSection id="pedicures" title="Pedicures" items={[
            { name: "Pedicure with gel overlay", price: "£40" },
          ]} />

          <PriceSection id="spray-tans" title="Spray Tans" items={[
            { name: "Spray tan", price: "£25" },
          ]} />

          <PriceSection id="vitamin-shots" title="Vitamin Shots" items={[
            { name: "B12", price: "£35" },
            { name: "Vitamin C", price: "£35" },
            { name: "Vitamin D", price: "£35" },
            { name: "Hay fever injection", price: "£75" },
          ]} note="Courses available." />

          <AnimatedSection>
            <div className="text-center mt-12 pt-8 border-t border-border">
              <p className="text-muted-foreground mb-6">Ready to book your treatment?</p>
              <a href="/booking" className="bg-primary text-primary-foreground px-10 py-4 rounded-full text-sm font-bold hover:opacity-90 transition-opacity uppercase tracking-wide">
                Book Now
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
}
