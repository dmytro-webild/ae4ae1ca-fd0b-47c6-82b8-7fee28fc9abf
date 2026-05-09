"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import { Star } from "lucide-react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="largeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        { name: "Over", id: "#about" },
        { name: "Werk", id: "#work" },
        { name: "Reviews", id: "#reviews" },
        { name: "Contact", id: "#contact" },
      ]}
      brandName="DAHMAN"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{ variant: "plain" }}
      title="Waar vakmanschap en elegantie samenkomen"
      description="Exclusieve retouches & maatwerk op het hoogste niveau."
      kpis={[
        { value: "4.9★", label: "Beoordeling" },
        { value: "24h", label: "Snelle service" },
        { value: "100%", label: "Precisie" },
      ]}
      enableKpiAnimation={true}
      buttons={[{ text: "Maak afspraak", href: "https://wa.me/32465153251" }]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DM985TJg6Thd8WL2SqZlHe28dV/uploaded-1778359064653-8tkjmfwx.jpg"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Over Dahman"
      description="Dahman Haute Couture staat voor precisie, stijl en vakmanschap. Elk kledingstuk wordt met zorg aangepast zodat het perfect aansluit op jouw lichaam en uitstraling."
      metrics={[
        { value: "+35", title: "Jaar ervaring" },
        { value: "1000+", title: "Tevreden klanten" },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/tailor-sewing-blue-suit_329181-13646.jpg?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="work" data-section="work">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        { id: "1", label: "Maatwerk", title: "Bespoke Fitting", items: ["Geavanceerde patroontekening", "Handgemaakte afwerking", "Luxueuze stoffenselectie"] },
        { id: "2", label: "Retouches", title: "Perfecte Retouche", items: ["Nauwkeurige aanpassingen", "Originele zoom behoud", "Snelle doorlooptijd"] },
        { id: "3", label: "Advies", title: "Stijladvies", items: ["Persoonlijke stijlanalyse", "Kleur- en stofadvies", "Trend & tijdloze look"] },
      ]}
      title="Onze Specialisaties"
      description="Wij bieden een breed scala aan diensten om uw kleding perfect te laten zitten."
    />
  </div>

  <div id="reviews" data-section="reviews">
    <TestimonialCardOne
      title="Google Reviews"
      description="Wat onze klanten zeggen over onze diensten"
      animationType="slide-up"
      gridVariant="three-columns-all-equal-width"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        { id: "r1", name: "Jan V.", role: "Klant", company: "Google Review", rating: 5, imageSrc: "" },
        { id: "r2", name: "Els D.", role: "Klant", company: "Google Review", rating: 5, imageSrc: "" },
        { id: "r3", name: "Pieter M.", role: "Klant", company: "Google Review", rating: 5, imageSrc: "" },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      testimonials={[
        { id: "1", name: "Sarah J.", handle: "@sarahj", testimonial: "Zeer tevreden over de retouche van mijn trouwjurk. Vakmanschap ten top!", rating: 5 },
        { id: "2", name: "Mark V.", handle: "@markv", testimonial: "Mijn maatpak zit nu perfect dankzij Dahman. Absolute aanrader.", rating: 5 },
      ]}
      showRating={true}
      animationType="blur-reveal"
      title="Wat onze klanten zeggen"
      description="Bekijk wat onze klanten over ons zeggen."
      textboxLayout="split"
      useInvertedBackground={false}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      faqs={[
        { id: "f1", title: "Hoe lang duurt een gemiddelde retouche?", content: "Dit varieert per kledingstuk." },
        { id: "f2", title: "Afspraak buiten kantooruren?", content: "Wij werken graag met u samen." },
        { id: "f3", title: "Alle stoffen?", content: "Ja, inclusief zijde, wol en leer." },
      ]}
      sideTitle="Veelgestelde vragen"
      sideDescription="Antwoorden op veelgestelde vragen."
      faqsAnimation="blur-reveal"
      useInvertedBackground={true}
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      names={["Fashion House A", "Couture Lab", "Design Pro", "Luxury Wear", "Tailor Union", "Style Hub", "Elite Fabrics"]}
      title="B2B "
      description="Onze partners en klanten"
      textboxLayout="default"
      useInvertedBackground={false}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Neem contact op"
      description="Kom langs of stuur ons een bericht. Van Eycklei 1, 2018 Antwerpen."
      inputs={[
        { name: "name", type: "text", placeholder: "Uw naam", required: true },
        { name: "email", type: "email", placeholder: "Uw e-mail", required: true },
      ]}
      textarea={{ name: "message", placeholder: "Waarmee kunnen wij u helpen?", rows: 4, required: true }}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DM985TJg6Thd8WL2SqZlHe28dV/uploaded-1778359421383-kf6f7cee.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      logoText="DAHMAN"
      columns={[
        { title: "Navigatie", items: [{ label: "Home", href: "#" }, { label: "Over", href: "#about" }] },
        { title: "Contact", items: [{ label: "Info", href: "#contact" }] }
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}