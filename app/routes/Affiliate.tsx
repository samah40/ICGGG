import Header from "~/components/separateComponents/Header";
import Footer from "~/components/separateComponents/Footer";
import AffiliateMainSection from "~/components/separatePages/AffiliateMainSection";
import type { Route } from "./+types/Affiliate";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "Affiliate" },
    { name: "description", content: "Affiliate" },
  ];
}

export default function Affiliate() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <AffiliateMainSection />
      <Footer />
    </div>
  );
}
