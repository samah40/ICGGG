import Header from "~/components/separateComponents/Header.js";
import Footer from "~/components/separateComponents/Footer.js";
import AboutUsSection from "~/components/Home/AboutUsSection.js";
import type { Route } from "./+types/AboutUs.tsx";
export function meta({}: Route.MetaArgs) {
  return [{ title: "About Us" }, { name: "description", content: "About Us" }];
}

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <AboutUsSection />
      <Footer />
    </div>
  );
}
