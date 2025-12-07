import Header from "~/components/separateComponents/Header";
import Footer from "~/components/separateComponents/Footer";
import NotificationsMainSection from "~/components/separatePages/NotificationsMainSection";
import { NotificationsSection } from "~/components/Home/NotificationsSection(deprecated)";
import type { Route } from "./+types/Notifications";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "Notifications" },
    { name: "description", content: "Notifications" },
  ];
}

export default function Notifications() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <NotificationsMainSection />
      {/* <NotificationsSection /> */}
      <Footer />
    </div>
  );
}
