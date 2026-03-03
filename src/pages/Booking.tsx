import { useState } from "react";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, CheckCircle2, Phone } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const serviceCategories: Record<string, string[]> = {
  "Sunbeds": ["3 min session", "6 min session", "9 min session", "12 min session", "15 min session", "60 min course", "90 min course", "120 min course"],
  "Anti-Wrinkle": ["1 area", "2 areas", "3 areas", "Lip flip", "Pebble chin", "Nose tip-lift", "Jawline slimming", "Brow lift"],
  "Dermal Fillers": ["Revolax 0.5ml", "Revolax 1ml", "Juvederm 0.5ml", "Juvederm 1ml", "Chin filler", "Cheek fillers", "Jaw fillers", "Filler dissolving"],
  "Facials": ["Classic facial", "Luxury facial", "Deep cleansing", "Aromatherapy facial", "Chemical peel", "Mesotherapy", "Dermaplane facial"],
  "Eye Treatments": ["Party lashes", "Lash tint", "Lash lift & tint", "Brow tint", "Lash & brow tint", "Brow reshape", "Korean lash lift"],
  "Waxing": ["Brow wax", "Upper lip", "Chin wax", "Bikini wax", "Full leg", "Half leg", "Under arm"],
  "Spray Tans": ["Spray tan"],
  "Vitamin Shots": ["B12", "Vitamin C", "Vitamin D", "Hay fever injection"],
  "Pedicures": ["Pedicure with gel overlay"],
};

const timeSlots = ["9:00", "9:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"];

export default function Booking() {
  const [category, setCategory] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!category || !service || !date || !time || !name.trim() || !phone.trim() || !email.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from("bookings").insert({
        category,
        service,
        preferred_date: format(date, "yyyy-MM-dd"),
        preferred_time: time,
        client_name: name.trim(),
        client_phone: phone.trim(),
        client_email: email.trim(),
        notes: notes.trim() || null,
        status: "pending",
      });

      if (error) throw error;
      setConfirmed(true);
      toast.success("Booking submitted successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please call us to book.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmed) {
    return (
      <Layout>
        <section className="py-28">
          <div className="container mx-auto px-4 text-center max-w-lg">
            <AnimatedSection>
              <CheckCircle2 className="w-20 h-20 text-primary mx-auto mb-6" />
              <h1 className="font-heading text-3xl font-bold mb-4">Booking Confirmed!</h1>
              <p className="text-muted-foreground mb-2">Thank you, <strong>{name}</strong>. We've received your booking request.</p>
              <p className="text-muted-foreground mb-2"><strong>{service}</strong> on <strong>{date && format(date, "EEEE, d MMMM yyyy")}</strong> at <strong>{time}</strong></p>
              <p className="text-sm text-muted-foreground mb-8">We'll confirm your appointment shortly via phone or email.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="/" className="bg-primary text-primary-foreground px-8 py-3 rounded-full text-sm font-semibold">Back to Home</a>
                <a href="tel:+441493738333" className="border-2 border-primary text-primary px-8 py-3 rounded-full text-sm font-semibold">Call Us</a>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="bg-pink-soft py-20 lg:py-28">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <p className="text-primary uppercase tracking-[0.3em] text-sm font-semibold mb-3">Book Your Treatment</p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">Book Now</h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">Select your treatment, pick a time, and we'll confirm your appointment.</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <AnimatedSection>
            <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 shadow-card border border-border/50 space-y-6">
              {/* Category */}
              <div>
                <label className="block text-sm font-medium mb-1.5">Service Category *</label>
                <select value={category} onChange={e => { setCategory(e.target.value); setService(""); }}
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="">Select category...</option>
                  {Object.keys(serviceCategories).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Service */}
              {category && (
                <div>
                  <label className="block text-sm font-medium mb-1.5">Treatment *</label>
                  <select value={service} onChange={e => setService(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option value="">Select treatment...</option>
                    {serviceCategories[category].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              )}

              {/* Date */}
              <div>
                <label className="block text-sm font-medium mb-1.5">Preferred Date *</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <button type="button" className={cn(
                      "w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-left flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-ring",
                      !date && "text-muted-foreground"
                    )}>
                      <CalendarIcon className="w-4 h-4" />
                      {date ? format(date, "EEEE, d MMMM yyyy") : "Pick a date"}
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={date} onSelect={setDate}
                      disabled={(d) => d < new Date() || d.getDay() === 0}
                      className="p-3 pointer-events-auto" />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-medium mb-1.5">Preferred Time *</label>
                <select value={time} onChange={e => setTime(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="">Select time...</option>
                  {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              {/* Personal details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Full Name *</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} maxLength={100}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Phone *</label>
                  <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} maxLength={20}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="+44..." />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Email *</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} maxLength={255}
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="you@email.com" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Notes (optional)</label>
                <textarea value={notes} onChange={e => setNotes(e.target.value)} maxLength={500} rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" placeholder="Any additional info..." />
              </div>

              <button type="submit" disabled={submitting}
                className="w-full bg-primary text-primary-foreground py-4 rounded-full text-sm font-bold hover:opacity-90 transition-opacity disabled:opacity-60 uppercase tracking-wide">
                {submitting ? "Submitting..." : "Confirm Booking"}
              </button>

              <p className="text-xs text-muted-foreground text-center">Deposit payments coming soon. You can also call to book:</p>
              <a href="tel:+441493738333" className="flex items-center justify-center gap-2 text-primary text-sm font-semibold hover:opacity-80 transition-opacity">
                <Phone className="w-4 h-4" /> +44 1493 738333
              </a>
            </form>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
}
