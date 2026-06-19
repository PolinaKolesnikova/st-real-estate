import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

import { Hero } from "@/components/sections/hero/hero";
import { Stats } from "@/components/sections/hero/stats";

import { Services } from "@/components/sections/services/services";
import { Solutions } from "@/components/sections/solutions/solutions";

import { ContactForm } from "@/components/sections/contact-form/contact-form";

export default function HomePage() {
  return (
    <main className="pt-[72px]">
      <Header />

      <Hero />

      <Stats />

      <Services />

      <Solutions />

      <ContactForm />

      <Footer />
    </main>
  );
}