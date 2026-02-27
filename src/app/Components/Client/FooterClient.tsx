import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
type value = "social" | "header" | "service" | "input";

export default function FooterClient({ value }: { value: value }) {
  if (value === "social")
    return (
      <div className="flex gap-4">
        {[Instagram, Youtube, Facebook, Twitter].map((Icon, idx) => (
          <a
            key={idx}
            href="#"
            className="text-gray-600 hover:text-[#c9a84c] transition-colors"
          >
            <Icon size={18} />
          </a>
        ))}
      </div>
    );
  if (value === "header")
    return (
      <ul className="space-y-4">
        {["Home", "About Us", "Services", "Portfolio", "Contact"].map(
          (link) => (
            <li key={link}>
              <a
                href="#"
                className="text-gray-500 hover:text-white text-sm transition-colors"
              >
                {link}
              </a>
            </li>
          ),
        )}
      </ul>
    );
  if (value === "service")
    return (
      <ul className="space-y-4">
        {[
          "Film Production",
          "Music Videos",
          "Commercial Ads",
          "Photography",
          "Post-Production",
        ].map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-gray-500 hover:text-white text-sm transition-colors"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    );
  return (
    <div className="flex flex-col gap-2">
      <input
        type="email"
        placeholder="Your email address"
        className="bg-white/5 border border-white/5 rounded-lg px-4 py-3 text-xs text-white outline-none focus:border-[#c9a84c]/50 transition-colors"
      />
      <button className="bg-[#c9a84c] text-black py-3 rounded-lg font-black text-[10px] uppercase tracking-widest hover:bg-[#e8c87a] transition-colors">
        Subscribe
      </button>
    </div>
  );
}
