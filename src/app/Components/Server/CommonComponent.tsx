import Header from "../Client/Header";
import Footer from "./Footer";

export default function CommonComponent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#c9a84c] selection:text-black">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
