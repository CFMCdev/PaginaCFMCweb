"use client";

import { useState } from "react";
import { useTina } from "tinacms/dist/react";
import type {
  AboutQuery,
  ContactQuery,
  HomeQuery,
  ServicesConnectionQuery,
  SettingsQuery,
} from "@/tina/__generated__/types";
import type { ServiceNode } from "@/lib/tina";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { TechMarquee } from "./TechMarquee";
import { ServicesSection } from "./Services";
import { ProcessSection } from "./ProcessSection";
import { AboutSection } from "./About";
import { ComplianceSection } from "./ComplianceSection";
import { FaqSection } from "./FaqSection";
import { ContactSection } from "./Contact";
import { Footer } from "./Footer";
import { CookieBanner } from "./CookieBanner";
import { PrivacyPolicyModal } from "./PrivacyPolicyModal";
import { TermsModal } from "./TermsModal";
import { TechRain } from "./TechRain";
import { OficinaChatWidget } from "./OficinaChatWidget";
import { sanitizeImageSrc } from "@/lib/security";

type TinaProps<T> = {
  query: string;
  variables: object;
  data: T;
};

type ActiveModal = "privacy" | "terms" | "cookies" | null;

export default function HomePage(props: {
  settings: TinaProps<SettingsQuery>;
  home: TinaProps<HomeQuery>;
  about: TinaProps<AboutQuery>;
  contact: TinaProps<ContactQuery>;
  services: TinaProps<ServicesConnectionQuery>;
}) {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [hasOpenedPolicy, setHasOpenedPolicy] = useState(false);

  const openPrivacyPolicy = () => {
    setHasOpenedPolicy(true);
    setActiveModal("privacy");
  };

  const { data: settingsData } = useTina({
    query: props.settings.query,
    variables: props.settings.variables,
    data: props.settings.data,
  });
  const { data: homeData } = useTina({
    query: props.home.query,
    variables: props.home.variables,
    data: props.home.data,
  });
  const { data: aboutData } = useTina({
    query: props.about.query,
    variables: props.about.variables,
    data: props.about.data,
  });
  const { data: contactData } = useTina({
    query: props.contact.query,
    variables: props.contact.variables,
    data: props.contact.data,
  });
  const { data: servicesData } = useTina({
    query: props.services.query,
    variables: props.services.variables,
    data: props.services.data,
  });

  const services = (servicesData.servicesConnection.edges ?? [])
    .map((edge) => edge?.node)
    .filter((node): node is NonNullable<ServiceNode> => node != null);

  const floatingLogoSrc =
    sanitizeImageSrc(settingsData.settings.logo) ?? "/uploads/cfmc-logo.jpg";

  return (
    <>
      <TechRain brandLogoSrc={floatingLogoSrc} />
      <a
        href="#inicio"
        title={`Volver al inicio — ${settingsData.settings.siteName.trim()}`}
        aria-label={`Volver al inicio — ${settingsData.settings.siteName.trim()}`}
        className="animate-float-slow fixed bottom-5 left-5 z-40 flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[#04231c] shadow-lg shadow-emerald-950/30 ring-2 ring-emerald-500/50 transition-all duration-200 hover:scale-110 hover:ring-emerald-400"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={floatingLogoSrc}
          alt={`Logo ${settingsData.settings.siteName.trim()}`}
          className="h-full w-full object-cover"
        />
      </a>
      <Header
        siteName={settingsData.settings.siteName}
        logo={settingsData.settings.logo}
        settings={settingsData.settings}
      />
      <main className="flex-1">
        <Hero home={homeData.home} />
        <TechMarquee />
        <ServicesSection services={services} />
        <ProcessSection />
        <AboutSection about={aboutData.about} />
        <ComplianceSection
          onOpenPrivacyPolicy={openPrivacyPolicy}
          onOpenTerms={() => setActiveModal("terms")}
          onOpenCookiePreferences={() => setActiveModal("cookies")}
        />
        <FaqSection />
        <ContactSection
          contact={contactData.contact}
          hasOpenedPolicy={hasOpenedPolicy}
          onOpenPrivacyPolicy={openPrivacyPolicy}
        />
      </main>
      <Footer
        settings={settingsData.settings}
        onOpenPrivacyPolicy={openPrivacyPolicy}
        onOpenTerms={() => setActiveModal("terms")}
        onOpenCookiePreferences={() => setActiveModal("cookies")}
      />

      <OficinaChatWidget />

      <CookieBanner
        preferencesOpen={activeModal === "cookies"}
        onOpenPreferences={() => setActiveModal("cookies")}
        onClosePreferences={() =>
          setActiveModal((current) => (current === "cookies" ? null : current))
        }
        onOpenPrivacyPolicy={openPrivacyPolicy}
      />

      {activeModal === "privacy" ? (
        <PrivacyPolicyModal
          onClose={() => setActiveModal(null)}
          companyName={settingsData.settings.siteName}
          contactEmail={contactData.contact.email}
          contactAddress={contactData.contact.address}
          contactCity={contactData.contact.city}
          onOpenCookiePreferences={() => setActiveModal("cookies")}
        />
      ) : null}

      {activeModal === "terms" ? (
        <TermsModal
          onClose={() => setActiveModal(null)}
          companyName={settingsData.settings.siteName}
          contactEmail={contactData.contact.email}
          contactPhone={contactData.contact.phone}
          contactAddress={contactData.contact.address}
          contactCity={contactData.contact.city}
          contactSchedule={contactData.contact.schedule}
        />
      ) : null}
    </>
  );
}
