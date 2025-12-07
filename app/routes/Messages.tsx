import Header from "~/components/separateComponents/Header";
import Footer from "~/components/separateComponents/Footer";
import MessagesMainSection from "~/components/messages/MessagesMainSection";
import type { Route } from "./+types/Messages";
export function meta({}: Route.MetaArgs) {
  return [{ title: "Messages" }, { name: "description", content: "Messages" }];
}

export default function Messages() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <MessagesMainSection />
      <Footer />
    </div>
  );
}
