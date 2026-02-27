"use Client";

import { Send } from "lucide-react";
import { useState } from "react";

export const ContactDetail = ({
  icon,
  label,
  val,
}: {
  icon: React.ReactNode;
  label: string;
  val: string;
}) => (
  <div className="flex items-center gap-6">
    <div className="w-12 h-12 bg-[#c9a84c]/10 rounded-xl flex items-center justify-center text-[#c9a84c]">
      {icon}
    </div>
    <div>
      <div className="text-[10px] uppercase tracking-widest text-gray-600 font-bold">
        {label}
      </div>
      <div className="text-sm font-semibold">{val}</div>
    </div>
  </div>
);

export const FormInput = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
}: any) => (
  <div>
    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold block mb-3">
      {label}
    </label>
    <input
      type={type}
      className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 text-sm text-white outline-none focus:border-[#c9a84c]/50 transition-colors"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required={required}
    />
  </div>
);

export const ContactForm=()=>{
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
    service: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: "", email: "", message: "", service: "" });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };
  return (
    <div className="glass p-10 rounded-3xl relative">
            <h3 className="text-xl font-bold mb-8">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FormInput
                  label="Full Name"
                  value={formState.name}
                  onChange={(v: string) =>
                    setFormState({ ...formState, name: v })
                  }
                  placeholder="Your full name"
                  required
                />
                <FormInput
                  label="Email Address"
                  type="email"
                  value={formState.email}
                  onChange={(v: string) =>
                    setFormState({ ...formState, email: v })
                  }
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold block mb-3">
                  Service Interested In
                </label>
                <select
                  className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 text-sm text-gray-400 outline-none focus:border-[#c9a84c]/50 transition-colors"
                  value={formState.service}
                  onChange={(e) =>
                    setFormState({ ...formState, service: e.target.value })
                  }
                >
                  <option value="">Select a service...</option>
                  <option value="film">Film Production</option>
                  <option value="music">Music Video</option>
                  <option value="ads">Commercial Ads</option>
                  <option value="photo">Photography</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold block mb-3">
                  Your Message
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 text-sm text-white outline-none focus:border-[#c9a84c]/50 transition-colors resize-none"
                  placeholder="Tell us about your project..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#c9a84c] text-black py-5 rounded-xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-[#e8c87a] transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </button>

              {isSuccess && (
                <div className="text-center text-[#c9a84c] text-xs font-bold uppercase tracking-widest animate-pulse">
                  ✅ Thank you! We'll be in touch soon.
                </div>
              )}
            </form>
          </div>
  )
}
