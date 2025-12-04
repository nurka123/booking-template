import { SiteConfig } from '../types';

export const siteConfig: SiteConfig = {
  brand: {
    name: "Lumina Aesthetics",
    logoText: "LUMINA",
  },
  navigation: [
    { label: "Services", href: "#services" },
    { label: "Experience", href: "#features" },
    { label: "Reviews", href: "#reviews" },
  ],
  hero: {
    title: "Redefine Your Radiance",
    subtitle: "Premium aesthetic treatments tailored to your unique beauty. Experience world-class care in a sanctuary of calm.",
    ctaText: "Book Appointment",
    backgroundImage: "https://picsum.photos/1920/1080?grayscale&blur=2",
  },
  features: {
    show: true,
    title: "The Lumina Experience",
    items: [
      {
        title: "Expert Specialists",
        description: "Our team consists of board-certified dermatologists and master estheticians.",
        icon: "Award",
      },
      {
        title: "Premium Products",
        description: "We use only the highest grade, organic, and clinically proven products.",
        icon: "Sparkles",
      },
      {
        title: "Private Suites",
        description: "Enjoy your treatment in sound-proofed, individual luxury suites.",
        icon: "ShieldCheck",
      },
    ],
  },
  services: {
    title: "Curated Treatments",
    items: [
      {
        id: "srv_01",
        name: "Signature HydraFacial",
        durationMinutes: 60,
        price: 180,
        description: "Deep cleansing, exfoliation, and hydration using super serums filled with antioxidants.",
        image: "https://picsum.photos/400/300?random=1",
      },
      {
        id: "srv_02",
        name: "Deep Tissue Massage",
        durationMinutes: 90,
        price: 220,
        description: "Realign deep layers of muscle and connective tissue to relieve chronic aches.",
        image: "https://picsum.photos/400/300?random=2",
      },
      {
        id: "srv_03",
        name: "Gold Radiance Peel",
        durationMinutes: 45,
        price: 300,
        description: "A luxurious anti-aging treatment infused with 24k gold particles.",
        image: "https://picsum.photos/400/300?random=3",
      },
    ],
  },
  reviews: {
    show: true,
    title: "Client Stories",
    items: [
      {
        id: "rev_1",
        author: "Sarah J.",
        rating: 5,
        text: "The best spa experience I've had in the city. The attention to detail is unmatched.",
      },
      {
        id: "rev_2",
        author: "Michael C.",
        rating: 5,
        text: "Professional, clean, and incredibly relaxing. Highly recommend the deep tissue massage.",
      },
      {
        id: "rev_3",
        author: "Elena R.",
        rating: 4,
        text: "Luxury at its finest. Booking was seamless and the staff made me feel like royalty.",
      },
    ],
  },
  footer: {
    columns: [
      {
        title: "Explore",
        links: [
          { label: "About Us", href: "#" },
          { label: "Careers", href: "#" },
          { label: "Press", href: "#" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy Policy", href: "#" },
          { label: "Terms of Service", href: "#" },
        ],
      },
    ],
    copyright: "© 2024 Lumina Aesthetics. All rights reserved.",
  },
  businessSettings: {
    hours: {
      start: "09:00",
      end: "18:00",
      days: [1, 2, 3, 4, 5, 6], // Mon-Sat
    },
    slotInterval: 30, // 30 minute granularity for slots
  },
};