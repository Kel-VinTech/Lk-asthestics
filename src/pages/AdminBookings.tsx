import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { supabase } from "@/integrations/supabase/client";
import { Lock } from "lucide-react";

const ADMIN_PASS = "lkaesthetics2024";

interface Booking {
  id: string;
  category: string;
  service: string;
  preferred_date: string;
  preferred_time: string;
  client_name: string;
  client_phone: string;
  client_email: string;
  notes: string | null;
  status: string;
  created_at: string;
}

export default function AdminBookings() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASS) {
      setAuthed(true);
    } else {
      alert("Incorrect password.");
    }
  };

  useEffect(() => {
    if (!authed) return;
    setLoading(true);
    supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setBookings((data as Booking[]) || []);
        setLoading(false);
      });
  }, [authed]);

  if (!authed) {
    return (
      <Layout>
        <section className="py-28">
          <div className="container mx-auto px-4 max-w-sm text-center">
            <Lock className="w-12 h-12 text-primary mx-auto mb-4" />
            <h1 className="font-heading text-2xl font-bold mb-6">Admin Access</h1>
            <form onSubmit={handleLogin} className="space-y-4">
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Enter admin password" />
              <button type="submit" className="w-full bg-primary text-primary-foreground py-3 rounded-full text-sm font-semibold">
                Login
              </button>
            </form>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-3xl font-bold mb-8">Bookings</h1>
          {loading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : bookings.length === 0 ? (
            <p className="text-muted-foreground">No bookings yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="py-3 px-2 font-semibold">Date</th>
                    <th className="py-3 px-2 font-semibold">Time</th>
                    <th className="py-3 px-2 font-semibold">Service</th>
                    <th className="py-3 px-2 font-semibold">Client</th>
                    <th className="py-3 px-2 font-semibold">Phone</th>
                    <th className="py-3 px-2 font-semibold">Email</th>
                    <th className="py-3 px-2 font-semibold">Notes</th>
                    <th className="py-3 px-2 font-semibold">Status</th>
                    <th className="py-3 px-2 font-semibold">Submitted</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.id} className="border-b border-border/50 hover:bg-pink-soft/50">
                      <td className="py-3 px-2">{b.preferred_date}</td>
                      <td className="py-3 px-2">{b.preferred_time}</td>
                      <td className="py-3 px-2"><span className="text-xs text-muted-foreground">{b.category}</span><br/>{b.service}</td>
                      <td className="py-3 px-2 font-medium">{b.client_name}</td>
                      <td className="py-3 px-2">{b.client_phone}</td>
                      <td className="py-3 px-2">{b.client_email}</td>
                      <td className="py-3 px-2 max-w-[150px] truncate">{b.notes || "—"}</td>
                      <td className="py-3 px-2">
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-pink-soft text-primary capitalize">{b.status}</span>
                      </td>
                      <td className="py-3 px-2 text-xs text-muted-foreground">{new Date(b.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
