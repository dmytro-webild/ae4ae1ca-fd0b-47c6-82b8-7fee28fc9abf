"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="largeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Over",
          id: "#about",
        },
        {
          name: "Werk",
          id: "#work",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="DAHMAN"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "plain",
      }}
      title="Waar vakmanschap en elegantie samenkomen"
      description="Exclusieve retouches & maatwerk op het hoogste niveau."
      kpis={[
        {
          value: "4.9★",
          label: "Beoordeling",
        },
        {
          value: "24h",
          label: "Snelle service",
        },
        {
          value: "100%",
          label: "Precisie",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Maak afspraak",
          href: "https://wa.me/32465153251",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/industrial-mannequin-drawings_482257-85237.jpg?_wi=1"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/fashion-atelier-with-idea-board-desk-with-clothing-line_23-2148846733.jpg",
          alt: "Fashion atelier with idea board and desk with clothing line",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-working-her-fashion-design-workshop-alone_23-2148877375.jpg",
          alt: "Woman working in her fashion design workshop alone",
        },
        {
          src: "http://img.b2bpic.net/free-photo/atelier-shop-full-sartorial-outfits_482257-90452.jpg",
          alt: "Atelier shop full of sartorial outfits",
        },
        {
          src: "http://img.b2bpic.net/free-photo/industrial-sewing-machine-needles_482257-85335.jpg",
          alt: "Industrial sewing machine and needles",
        },
        {
          src: "http://img.b2bpic.net/free-photo/industrial-mannequin-drawings_482257-85237.jpg",
          alt: "luxury fashion atelier interior",
        },
      ]}
      avatarText="Vertrouwd door honderden tevreden klanten"
      marqueeItems={[
        {
          type: "text",
          text: "Maatwerk",
        },
        {
          type: "text",
          text: "Retouches",
        },
        {
          type: "text",
          text: "Stijladvies",
        },
        {
          type: "text",
          text: "Premium stoffen",
        },
        {
          type: "text",
          text: "Snelle service",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Over Dahman"
      description="Dahman Haute Couture staat voor precisie, stijl en vakmanschap. Elk kledingstuk wordt met zorg aangepast zodat het perfect aansluit op jouw lichaam en uitstraling."
      metrics={[
        {
          value: "15+",
          title: "Jaar ervaring",
        },
        {
          value: "500+",
          title: "Tevreden klanten",
        },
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
        {
          id: "1",
          label: "Maatwerk",
          title: "Bespoke Fitting",
          items: [
            "Geavanceerde patroontekening",
            "Handgemaakte afwerking",
            "Luxueuze stoffenselectie",
          ],
        },
        {
          id: "2",
          label: "Retouches",
          title: "Perfecte Retouche",
          items: [
            "Nauwkeurige aanpassingen",
            "Originele zoom behoud",
            "Snelle doorlooptijd",
          ],
        },
        {
          id: "3",
          label: "Advies",
          title: "Stijladvies",
          items: [
            "Persoonlijke stijlanalyse",
            "Kleur- en stofadvies",
            "Trend & tijdloze look",
          ],
        },
      ]}
      title="Onze Specialisaties"
      description="Wij bieden een breed scala aan diensten om uw kleding perfect te laten zitten."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          date: "12-05-2025",
          title: "Excellent werk",
          quote: "Zeer tevreden over de retouche van mijn trouwjurk. Vakmanschap ten top!",
          tag: "Bridal",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-attractive-woman-white-jacket-leaning-fence-street-she-is-smiling-side_197531-1118.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/industrial-mannequin-drawings_482257-85237.jpg?_wi=2",
          imageAlt: "elegant woman smiling fashion",
        },
        {
          id: "2",
          name: "Mark V.",
          date: "10-04-2025",
          title: "Top service",
          quote: "Mijn maatpak zit nu perfect dankzij Dahman. Absolute aanrader.",
          tag: "Suits",
          avatarSrc: "http://img.b2bpic.net/free-photo/side-view-man-choosing-jacket-shop_171337-18967.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/tailor-sewing-blue-suit_329181-13646.jpg?_wi=2",
          imageAlt: "elegant woman smiling fashion",
        },
        {
          id: "3",
          name: "Elena R.",
          date: "05-03-2025",
          title: "Geweldig oog voor detail",
          quote: "Prachtige afwerking en heel vriendelijke service. Kom zeker terug.",
          tag: "Couture",
          avatarSrc: "http://img.b2bpic.net/free-photo/two-stylish-women-black-white-suits-stands-outside-villa-wall-glass-wall_343596-2818.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-designer-s-studio-with-essential-elements_23-2150414739.jpg",
          imageAlt: "elegant woman smiling fashion",
        },
        {
          id: "4",
          name: "David K.",
          date: "20-02-2025",
          title: "Snel en vakkundig",
          quote: "De service was erg snel en het resultaat overtrof mijn verwachtingen.",
          tag: "General",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-sexy-handsome-fashion-male-model-man-dressed-elegant-suit-black-studio-lights-background-glasses_158538-9600.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/personal-shopper-office-with-client_23-2148929556.jpg",
          imageAlt: "elegant woman smiling fashion",
        },
        {
          id: "5",
          name: "Sophie L.",
          date: "15-01-2025",
          title: "Mijn favoriete atelier",
          quote: "Vakmanschap en passie in elke steek. Heel gelukkig met mijn kleding.",
          tag: "Couture",
          avatarSrc: "http://img.b2bpic.net/free-photo/personal-shopper-office-with-client_23-2148929569.jpg",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=9lqggp",
          imageAlt: "elegant woman smiling fashion",
        },
      ]}
      title="Wat onze klanten zeggen"
      description="Ervaringen van onze gewaardeerde cliënten."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "Hoe lang duurt een gemiddelde retouche?",
          content: "Dit varieert per kledingstuk, maar wij streven naar de snelst mogelijke service zonder in te leveren op kwaliteit.",
        },
        {
          id: "f2",
          title: "Kan ik een afspraak maken buiten kantooruren?",
          content: "Wij werken graag met u samen om een tijdstip te vinden dat in uw planning past. Contacteer ons via WhatsApp.",
        },
        {
          id: "f3",
          title: "Werken jullie met alle soorten stoffen?",
          content: "Ja, ons vakmanschap strekt zich uit over alle type stoffen, inclusief zijde, wol en leer.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/personal-shopper-office-with-client_23-2148929569.jpg"
      title="Veelgestelde vragen"
      description="Hier vindt u antwoorden op de meest voorkomende vragen over onze diensten."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Fashion House A",
        "Couture Lab",
        "Design Pro",
        "Luxury Wear",
        "Tailor Union",
        "Style Hub",
        "Elite Fabrics",
      ]}
      title="Vertrouwd door"
      description="Wij werken samen met toonaangevende modehuizen en partners."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Neem contact op"
      description="Kom langs of stuur ons een bericht. Van Eycklei 1, 2018 Antwerpen."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Uw naam",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Uw e-mail",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Waarmee kunnen wij u helpen?",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/full-shot-unknown-woman-posing_23-2149551296.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="DAHMAN"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "© 2026 Dahman Haute Couture",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
