import type { Metadata } from "next";
import { Loader } from "@/components/site/Loader";
import { HomeMotion } from "@/components/site/HomeMotion";
import { Hero } from "@/components/site/sections/Hero";
import { Studio } from "@/components/site/sections/Studio";
import { Work } from "@/components/site/sections/Work";
import { Notes } from "@/components/site/sections/Notes";
import { Services } from "@/components/site/sections/Services";
import { Contact } from "@/components/site/sections/Contact";
import { brand } from "@/config";

export const metadata: Metadata = {
  title: brand.seo.title,
  description: brand.seo.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main id="top">
      <Loader />
      <Hero />
      <Studio />
      <Work />
      <Notes />
      <Services />
      <Contact />
      <HomeMotion />
    </main>
  );
}
