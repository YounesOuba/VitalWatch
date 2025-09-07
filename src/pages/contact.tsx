import Header from "@/components/layout/Header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background flex">
  <Header />
      <main className="flex-1 ml-64 container mx-auto px-4 py-8 flex items-center justify-center">
        <section className="w-full bg-card rounded-lg shadow-card p-8">
          <h2 className="text-3xl font-bold mb-6 text-primary flex items-center gap-2">
            <Mail className="h-6 w-6" /> Contactez-nous
          </h2>
          {submitted ? (
            <div className="text-green-600 font-semibold text-center">Merci pour votre message !</div>
          ) : (
            <form className="space-y-10" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-muted-foreground mb-1">Nom</label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-1">Email</label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Votre email"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-muted-foreground mb-1">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Votre message..."
                  className="w-full min-h-[100px] rounded-md border border-border px-3 py-2 text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <Button type="submit" className="w-full bg-primary text-white font-semibold shadow-button">Envoyer</Button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
};

export default Contact;



