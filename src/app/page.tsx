"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Database, Rocket, Shield } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="largeSmall"
        background="fluid"
        cardStyle="glass-elevated"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="ProdMark"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "gradient-bars",
      }}
      title="Drive Growth With Digital Intelligence"
      description="Unlock scalable marketing systems designed for high-performing digital products. We turn data into revenue."
      tag="MARKETING INTELLIGENCE"
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
        {
          text: "View Case Studies",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/3d-graph-computer-illustration_23-2151884874.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-employee-yawning-feeling-sleepy-desk-working-financial-business-report-office-exhausted-startup-worker-planning-investment-project-feeling-sleepy-night-tripod-shot_482257-63113.jpg",
          alt: "Team member 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/entrepreneur-working-financial-growth-late-night_482257-75036.jpg",
          alt: "Team member 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-laptop-keyboard-colorful-neon-illumination-eyeglasses_169016-33914.jpg",
          alt: "Team member 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-working-from-smart-house-controlling-ambience-with-wifi-gadget_482257-9703.jpg",
          alt: "Team member 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/businessman-smiling-looking-camera_23-2148112827.jpg",
          alt: "Team member 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Data-Driven",
        },
        {
          type: "text",
          text: "Scalable Growth",
        },
        {
          type: "text",
          text: "User Acquisition",
        },
        {
          type: "text",
          text: "ROI Focused",
        },
        {
          type: "text",
          text: "Digital Mastery",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="WHO WE ARE"
      title="Experts in Product Performance"
      description="We specialize in data-driven strategies that help digital product brands reach their true market potential through technical precision and creative execution."
      subdescription="Our team bridges the gap between complex software capabilities and user demand, creating sustainable growth loops for your brand."
      icon={Shield}
      imageSrc="http://img.b2bpic.net/free-photo/team-diverse-coworkers-modern-office-discuss-their-project-together_93675-133719.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBorderGlow
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          icon: Rocket,
          title: "Launch Acceleration",
          description: "Rapid GTM execution with optimized funnel logic for immediate product adoption.",
        },
        {
          icon: Shield,
          title: "Brand Security",
          description: "Protect your market position with enterprise-grade data analysis and competitive monitoring.",
        },
        {
          icon: Database,
          title: "AI Integration",
          description: "Leverage machine learning to automate outreach and segment your highest-value users.",
        },
      ]}
      title="Marketing Systems That Work"
      description="Robust technical infrastructure and creative strategy for every stage of your digital product lifecycle."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          brand: "ProdMark",
          name: "Marketing Automation Suite",
          price: "$499",
          rating: 5,
          reviewCount: "128",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-tablet-phone-plain-background_23-2148281076.jpg",
        },
        {
          id: "2",
          brand: "ProdMark",
          name: "Growth Strategy E-Book",
          price: "$99",
          rating: 4,
          reviewCount: "89",
          imageSrc: "http://img.b2bpic.net/free-photo/eid-responsive-shopping_187299-47533.jpg",
        },
        {
          id: "3",
          brand: "ProdMark",
          name: "Analytics Mobile App",
          price: "$29/mo",
          rating: 5,
          reviewCount: "342",
          imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design-smartphone_23-2150165979.jpg",
        },
        {
          id: "4",
          brand: "ProdMark",
          name: "Advanced Funnel Training",
          price: "$199",
          rating: 5,
          reviewCount: "56",
          imageSrc: "http://img.b2bpic.net/free-photo/e-learning-knowledge-online-class_53876-120718.jpg",
        },
        {
          id: "5",
          brand: "ProdMark",
          name: "UX Design Masterclass",
          price: "$249",
          rating: 4,
          reviewCount: "210",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-home-office-using-ai-software-turning-text-prompt-into-photos_482257-120282.jpg",
        },
        {
          id: "6",
          brand: "ProdMark",
          name: "Conversion Optimization Tool",
          price: "$799",
          rating: 5,
          reviewCount: "87",
          imageSrc: "http://img.b2bpic.net/free-photo/white-male-professional-reviewing-business-statistics-laptop-with-isolated-mockup-template_482257-136174.jpg",
        },
      ]}
      title="Premium Digital Assets"
      description="Explore our curated catalog of software tools, strategic templates, and training modules."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "150%",
          title: "Avg. Revenue Lift",
          description: "Increased product revenue for our core partners.",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-architectural-building-structure-world-trade-center-oculus-new-york_181624-2336.jpg",
        },
        {
          id: "m2",
          value: "2.4M",
          title: "Leads Generated",
          description: "High-intent leads captured across campaigns.",
          imageSrc: "http://img.b2bpic.net/free-photo/view-footbridge-night_1359-1078.jpg",
        },
        {
          id: "m3",
          value: "40+",
          title: "Brands Scaled",
          description: "Successfully optimized digital marketing systems.",
          imageSrc: "http://img.b2bpic.net/free-photo/server-racks-storing-ai-datasets-simulation-training-predictive-tasks_482257-124190.jpg",
        },
      ]}
      title="Results You Can Measure"
      description="We don't just guess; we provide verifiable impact across every marketing channel."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          role: "CEO",
          testimonial: "The strategies implemented here transformed our digital product reach overnight.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-outdoor-businessman_23-2148763884.jpg",
        },
        {
          id: "2",
          name: "Michael Chen",
          role: "CTO",
          testimonial: "Truly data-driven. The engineering precision they bring to marketing is unmatched.",
          imageSrc: "http://img.b2bpic.net/free-photo/people-having-dinner-luxurious-restaurants_23-2151081912.jpg",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          role: "CMO",
          testimonial: "Finally, a agency that understands technical marketing at scale.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-content-man-using-smartphone-pub_1262-3485.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          role: "Product Manager",
          testimonial: "Their approach to funnel optimization is nothing short of incredible.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-painter-white-shirt-striped-t-shirt-sitting-floor-thoughtfully-looking-camera-while-drawing-by-watercolor-with-paint-tools-near-home_574295-3776.jpg",
        },
        {
          id: "5",
          name: "Alex Smith",
          role: "Founder",
          testimonial: "Our growth trajectory was completely redefined after partnering with them.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-smiling-senior-business-man-relaxing_1262-2369.jpg",
        },
      ]}
      title="Client Success Stories"
      description="Hear from the brands we've helped reach their growth potential."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "InnovateTech",
        "GrowthLab",
        "DataPrime",
        "Velocity",
        "SparkScale",
        "DigitalCore",
        "Nexus",
      ]}
      title="Trusted By Industry Leaders"
      description="Partnering with the world's most ambitious digital brands."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split-description"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How do you measure success?",
          content: "We track key performance metrics specific to your industry, focused heavily on ROI and user acquisition cost.",
        },
        {
          id: "2",
          title: "Can you handle enterprise clients?",
          content: "Absolutely, our infrastructure is built for high-scale enterprise requirements and large product teams.",
        },
        {
          id: "3",
          title: "Do you offer custom integrations?",
          content: "Yes, we integrate seamlessly with your existing stack, including major CRM and analytics platforms.",
        },
        {
          id: "4",
          title: "What is the typical ramp-up period?",
          content: "We begin with a 2-week discovery and audit phase, followed by immediate execution and optimization.",
        },
      ]}
      title="Commonly Asked Questions"
      description="Everything you need to know about partnering with our digital marketing studio."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Let's Scale Your Brand"
      description="Get in touch to discuss your current marketing stack and potential growth opportunities."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Full Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Business Email",
          required: true,
        },
        {
          name: "website",
          type: "text",
          placeholder: "Company Website",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your digital product...",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/words-data-integration-with-dart-target_1357-135.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "Products",
              href: "#products",
            },
            {
              label: "About",
              href: "#about",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      logoText="ProdMark"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
