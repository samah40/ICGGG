// fill it with welcome message
import Header from "~/components/separateComponents/Header";
import Footer from "~/components/separateComponents/Footer";
import type { Route } from "./+types/requests";
import RequestsMainSection from "../components/requests/RequestsMainSection";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "Requests" },
    {
      name: "description",
      content: "View your requests",
    },
  ];
}
export default function Requests() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <RequestsMainSection />
      <Footer />
    </div>
  );
}
