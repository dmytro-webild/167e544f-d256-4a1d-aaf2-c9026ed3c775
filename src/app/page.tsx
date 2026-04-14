"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumLarge"
        background="floatingGradient"
        cardStyle="gradient-radial"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Logic",
          id: "#features",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Support",
          id: "#faq",
        },
      ]}
      brandName="CogniFlow AI"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Logic That Thinks Like You."
      description="CogniFlow AI isn't just another language model—it reflects your unique cognitive logic and behavior. Experience the future of human-aligned reasoning."
      testimonials={[
        {
          name: "Sarah Chen",
          handle: "@sarahc",
          testimonial: "Finally, an AI that actually understands the logic behind my workflow.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pensive-middle-aged-man-with-beard-hairstyle-dressed-elegant-blue-suit-textured-dark-background-studio_613910-19917.jpg",
        },
        {
          name: "Marcus Thorne",
          handle: "@mthorne",
          testimonial: "It's like looking into a cognitive mirror. Unparalleled reasoning.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/startup-worker-uses-laptop-open-space-reviewing-project-data-documents-workstation-executive-assistant-working-marketing-strategy-business-development-ai-developer_482257-65810.jpg",
        },
        {
          name: "Elena Rodriguez",
          handle: "@elena_dev",
          testimonial: "The human-like behavior of this AI has cut my planning time in half.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-cheerful-stylish-businesswoman-with-laptop-happily-looking-camera-city-street_574295-2595.jpg",
        },
        {
          name: "David Kim",
          handle: "@dkim",
          testimonial: "Truly a premium experience for those who need deep logical insights.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/executive-touching-her-chin-with-finger_1149-91.jpg",
        },
        {
          name: "Alex Rivera",
          handle: "@arivera",
          testimonial: "Sophisticated, fast, and incredibly intuitive. Worth every penny.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-pensive-mid-adult-businesswoman-pouting-lips_1262-16448.jpg",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/artificial-intelligence-enabling-computers-replicate-human-brain-functioning-machine-learning-algorithms-used-computational-operations-based-data-pattern-recognition-3d-render-animation_482257-66074.jpg"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/close-up-portrait-handsome-middle-aged-man-with-beard-hairstyle-dressed-elegant-formal-suit-textured-dark-background-studio_613910-19909.jpg",
          alt: "Close-up portrait of a handsome middle-aged man with beard and hairstyle dressed in an elegant formal suit on a textured dark background in studio.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiling-blonde-businesswoman-formal-dressed-isolated-dark-textured-background_613910-5391.jpg",
          alt: "Portrait of a smiling blonde businesswoman formal dressed. Isolated on a dark textured background.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/confident-african-american-businessman-black-classic-jacket-isolated-dark-background_613910-17869.jpg",
          alt: "Confident African-American businessman in a black classic jacket. Isolated on a dark background.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-portrait-middle-aged-man-with-beard-hairstyle-dressed-elegant-blue-suit-textured-dark-background-studio_613910-19853.jpg",
          alt: "Close-up portrait of a middle-aged man with beard and hairstyle dressed in an elegant blue suit on a textured dark background in studio.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-female-executive-leaning-glass-wall_1170-1930.jpg",
          alt: "Portrait of beautiful female executive leaning on a glass wall",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSixteen
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      negativeCard={{
        items: [
          "Generic language patterns",
          "Disconnected logical sequences",
          "Standard non-human responses",
        ],
      }}
      positiveCard={{
        items: [
          "Deep cognitive reflection",
          "Logic tailored to your behavior",
          "Adaptive behavioral mapping",
        ],
      }}
      title="Adaptive Reasoning Engine"
      description="Compare your traditional AI workflows to the CogniFlow experience."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "pro",
          badge: "Premium",
          price: "$149",
          subtitle: "Per 31 days of advanced logic access",
          features: [
            "Full cognitive reasoning suite",
            "Unlimited behavioral mapping",
            "Priority logic processing",
            "End-to-end data encryption",
          ],
        },
      ]}
      title="Invest in Excellence"
      description="Premium access for those who refuse to compromise on logical quality."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How does CogniFlow work?",
          content: "Our engine uses advanced neural behavioral mapping to align with your specific logic patterns.",
        },
        {
          id: "2",
          title: "What about payments?",
          content: "Payments can be made via UPI to 9336204108@fam or the registered account. Your 31-day cycle begins instantly.",
        },
        {
          id: "3",
          title: "Is my data safe?",
          content: "Privacy is at the core. We never store or reuse your logic patterns for training others.",
        },
      ]}
      title="Logical Queries"
      description="Answers about our premium cognitive service."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get Started with Premium Logic"
      description="Interested in enterprise access or custom behavioral mapping? Contact our integration team today."
      imageSrc="http://img.b2bpic.net/free-photo/3d-abstract-data-technology-background-with-low-poly-plexus-design_1048-17287.jpg"
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Describe your specific logical needs...",
        rows: 4,
        required: true,
      }}
      buttonText="Submit Inquiry"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/illustration-circle-with-abstract-neon-light-effects-great-futuristic-background_181624-32778.jpg"
      logoText="CogniFlow AI"
      columns={[
        {
          title: "Access",
          items: [
            {
              label: "Purchase",
              href: "#pricing",
            },
            {
              label: "Support",
              href: "#faq",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2025 CogniFlow AI. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
