"use client";

import { useTranslations } from "next-intl";
import { ZenarateNav } from "@/components/zenarate/ZenarateNav";
import { ZenarateFooter } from "@/components/zenarate/ZenarateFooter";
import { LogoOrbit } from "@/components/zenarate/LogoOrbit";
import { Leadership } from "@/components/Leadership";
import { JsonLd } from "@/components/JsonLd";
import { faqPageJsonLd } from "@/lib/json-ld";
import { Hero } from "@/components/home/Hero";
import { ProofBar } from "@/components/home/ProofBar";
import { Manifesto } from "@/components/home/Manifesto";
import { Solutions } from "@/components/home/Solutions";
import { Process } from "@/components/home/Process";
import { Cases } from "@/components/home/Cases";
import { Industries } from "@/components/home/Industries";
import { Faq } from "@/components/home/Faq";
import { ClosingCta } from "@/components/home/ClosingCta";
import { ContactStrip } from "@/components/home/ContactStrip";

export function HomePage() {
  const t = useTranslations("home.faq");
  const faqItems: { q: string; a: string }[] = t.raw("items");

  return (
    <>
      <JsonLd data={faqPageJsonLd(faqItems)} />
      <ZenarateNav />
      <main>
        <Hero />
        <ProofBar />
        <LogoOrbit />
        <Manifesto />
        <Solutions />
        <Process />
        <Cases />
        <Industries />
        <Leadership />
        <Faq />
        <ClosingCta />
        <ContactStrip />
      </main>
      <ZenarateFooter />
    </>
  );
}
