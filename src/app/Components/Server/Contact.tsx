import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Youtube,
  Facebook,
  Twitter,
  Linkedin,
} from "lucide-react";
import { ContactDetail, ContactForm, FormInput } from "../Client/ContactClient";

const Contact: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#c9a84c] font-bold block mb-4">
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-black mb-8">
              Let's Create Something{" "}
              <span className="text-[#c9a84c]">Amazing</span>
            </h2>
            <p className="text-gray-500 mb-12 max-w-md">
              Whether you have a specific project in mind or just want to
              explore possibilities, our team is ready to bring your vision to
              life.
            </p>

            <div className="space-y-8">
              <ContactDetail
                icon={<MapPin size={18} />}
                label="Location"
                val="Film City Complex, Hyderabad, India"
              />
              <ContactDetail
                icon={<Phone size={18} />}
                label="Phone"
                val="+91 98765 43210"
              />
              <ContactDetail
                icon={<Mail size={18} />}
                label="Email"
                val="hello@swapnachitra.com"
              />
              <ContactDetail
                icon={<Clock size={18} />}
                label="Working Hours"
                val="Mon – Sat: 9:00 AM – 7:00 PM"
              />
            </div>

            <div className="mt-12 flex gap-3">
              {[Instagram, Youtube, Facebook, Twitter, Linkedin].map(
                (Icon, idx) => (
                  <a
                    key={idx}
                    href="#"
                    className="w-10 h-10 glass rounded-lg flex items-center justify-center text-gray-500 hover:text-[#c9a84c] hover:border-[#c9a84c]/30 transition-all hover:-translate-y-1"
                  >
                    <Icon size={18} />
                  </a>
                ),
              )}
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;
