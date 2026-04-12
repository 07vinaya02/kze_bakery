import { useState } from "react";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(15),
  message: z.string().trim().min(1, "Please enter your order details").max(1000),
});

const ContactForm = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    const text = encodeURIComponent(
      `Hello New Bakery Kanhangad,\nI want to place an order.\nName: ${form.name}\nPhone: ${form.phone}\nOrder Details: ${form.message}`
    );
    window.open(`https://wa.me/919876543210?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="py-20 bg-secondary">
      <div className="container mx-auto px-4 max-w-xl">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-foreground mb-4">
          Place Your Order
        </h2>
        <p className="text-center text-muted-foreground mb-8">
          Fill in your details and we'll connect on WhatsApp
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          {(["name", "phone", "message"] as const).map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium text-foreground mb-1 capitalize">{field === "message" ? "Order Details" : field}</label>
              {field === "message" ? (
                <textarea
                  rows={4}
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Describe your order..."
                />
              ) : (
                <input
                  type={field === "phone" ? "tel" : "text"}
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder={field === "phone" ? "Your phone number" : "Your name"}
                />
              )}
              {errors[field] && <p className="text-destructive text-xs mt-1">{errors[field]}</p>}
            </div>
          ))}
          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Send via WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
