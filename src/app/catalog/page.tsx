import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

import { CatalogClient } from "@/components/sections/catalog/catalog-client";

import { getProperties } from "@/lib/get-properties";

export default async function CatalogPage() {
  const properties = await getProperties();

  return (
    <main className="min-h-screen bg-[#1C1C21] pt-[72px]">
      <Header />

      <CatalogClient
        properties={properties}
      />

      <Footer />
    </main>
  );
}