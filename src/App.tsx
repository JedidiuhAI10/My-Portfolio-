import { useCallback, useEffect, useRef, useState } from "react";
import ClickSpark from "@/components/ui/click-spark";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ArrowUp, X, Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";
import KineticNavigation from "@/components/ui/kinetic-navigation";
import { ChatbotModal } from "@/components/ui/chatbot-modal";
import { TextReveal } from "@/components/ui/cascade-text";
import { WaveText } from "@/components/ui/wave-text";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FloatingPaths } from "@/components/ui/background-paths";
import BorderGlow from "@/components/ui/border-glow";
import { Footer } from "@/components/ui/modem-animated-footer";
import ScrollFloat from "@/components/ui/ScrollFloat";
import { Testimonial } from "@/components/ui/design-testimonial";
import Ferrofluid from "@/components/ui/ferrofluid";
import { supabase } from "@/utils/supabase";
import { AdminDashboard } from "@/components/ui/admin-dashboard";

const categories = [
  "All",
  "Websites",
  "Web Portfolio",
  "Web Invitation",
  "Mobile App",
  "Custom Games",
  "Graphics Design",
  "Video Editing",
];

const projects = [
  {
    title: "181 Lounge Coffee Shop",
    description:
      "A complete restaurant and lounge website featuring menu showcases, gallery, online presence, and brand identity for 181 Lounge Coffee Shop.",
    url: "https://www.181lounge.com/",
    category: "Websites",
    tags: ["Restaurant", "Web Design", "Branding", "Gallery"],
    image: "/images/181.png",
    gallery: [
      "/images/181a.png",
      "/images/181b.png",
      "/images/181c.png",
      "/images/181d.png",
      "/images/181e.png",
      "/images/181f.png",
      "/images/181g.png",
      "/images/181h.png",
    ],
    video: "/videos/181.mp4",
  },
  {
    title: "Eyir Clinic Website",
    description:
      "A complete clinic website featuring service showcases, online presence, and brand identity for Eyir Clinic.",
    url: "https://eyirclinicwebsite.netlify.app/",
    category: "Websites",
    tags: ["Clinic", "Web Design", "Healthcare", "Branding"],
    image: "/images/eyir1.png",
    gallery: [
      "/images/eyir1.png",
      "/images/eyir2.png",
      "/images/eyir3.png",
      "/images/eyir4.png",
      "/images/eyir5.png",
      "/images/eyir6.png",
    ],
    video: "/videos/eyir-clinic-tour.mp4",
  },
  {
    title: "Louise Freedom Portfolio Website",
    description:
      "A personal portfolio website showcasing creative projects, skills, and design work with a modern, responsive interface.",
    url: "https://louisefreedomportfolio.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/louise.png",
    gallery: [
      "/images/louise.png",
      "/images/louise1.png",
      "/images/louise2.png",
      "/images/louise3.png",
      "/images/louise4.png",
      "/images/louise5.png",
    ],
    video: "/videos/louise.mp4",
  },
  {
    title: "Jenefer's Portfolio Website",
    description:
      "A personal portfolio website showcasing work, skills, and creative projects with a clean, modern design.",
    url: "https://jeneferuson.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/jen1.png",
    gallery: [
      "/images/jen1.png",
      "/images/jen2.png",
      "/images/jen3.png",
      "/images/jen4.png",
      "/images/jen5.png",
      "/images/jen6.png",
      "/images/jen7.png",
      "/images/jen8.png",
    ],
    video: "/videos/jen_opt.mp4",
  },
  {
    title: "Jas's Portfolio Website",
    description:
      "A personal portfolio website showcasing creative work, skills, and projects with a modern and elegant design.",
    url: "https://jassportfoliova.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/jas.png",
    gallery: [
      "/images/jas.png",
      "/images/jas2.png",
      "/images/jas3.png",
      "/images/jas4.png",
      "/images/jas5.png",
      "/images/jas6.png",
      "/images/jas7.png",
    ],
    video: "/videos/jasmine_opt.mp4",
  },
  {
    title: "Aries America's Portfolio Website",
    description:
      "A sleek personal portfolio website showcasing creative projects, skills, and experiences with a modern UI.",
    url: "https://ariesamericaportfolio.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/ar.png",
    gallery: [
      "/images/ar.png",
      "/images/ar1.png",
      "/images/ar2.png",
      "/images/ar3.png",
      "/images/ar4.png",
      "/images/ar5.png",
      "/images/ar6.png",
    ],
    video: "/videos/ar_opt.mp4",
  },
  {
    title: "Machrislyn Villanueva's Portfolio Website",
    description:
      "A creative personal portfolio website showcasing skills, projects, and design work with a polished interface.",
    url: "https://machrislynvillanuevaportfolio.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/ma.png",
    gallery: [
      "/images/ma.png",
      "/images/ma1.png",
      "/images/ma2.png",
      "/images/ma3.png",
      "/images/ma4.png",
    ],
    video: "/videos/ma_opt.mp4",
  },
  {
    title: "Kai Zacedral's Portfolio Website",
    description:
      "A personal portfolio website showcasing creative projects, skills, and design work with a modern, responsive interface.",
    url: "https://kaizacatedralportfolio.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/kai1.png",
    gallery: [
      "/images/kai1.png",
      "/images/kai2.png",
      "/images/kai3.png",
      "/images/kai4.png",
      "/images/kai5.png",
      "/images/kai6.png",
    ],
    video: "/videos/kai.mp4",
  },
  {
    title: "Cas Portfolio Website",
    description:
      "A personal portfolio website showcasing projects, skills, and creative work with a modern, responsive design.",
    url: "https://casporfolio.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/cas.png",
    gallery: [
      "/images/cas.png",
      "/images/cas1.png",
      "/images/cas2.png",
      "/images/cas3.png",
      "/images/cas4.png",
      "/images/cas5.png",
      "/images/cas6.png",
    ],
    video: "/videos/cas.mp4",
  },
  {
    title: "NJ Bania's Portfolio Website",
    description:
      "A personal portfolio website showcasing projects, skills, and experience with a modern, responsive design and interactive UI.",
    url: "https://njbaniasportfolio.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Responsive"],
    image: "/images/nj.png",
    gallery: [
      "/images/nj.png",
      "/images/nj1.png",
      "/images/nj2.png",
      "/images/nj3.png",
      "/images/nj4.png",
      "/images/nj5.png",
      "/images/nj6.png",
    ],
    video: "/videos/nj_opt2.mp4",
  },
  {
    title: "Roman Eros Portfolio Website",
    description:
      "A personal portfolio website showcasing creative projects, skills, and design work with a modern, responsive interface.",
    url: "https://romanerosportfolio.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/eros.png",
    gallery: [
      "/images/eros.png",
      "/images/eros1.png",
      "/images/eros2.png",
      "/images/eros3.png",
      "/images/eros4.png",
    ],
    video: "/videos/eros.mp4",
  },
  {
    title: "Justin Salvador Portfolio Website",
    description:
      "A personal portfolio website showcasing creative projects, skills, and design work with a modern, responsive interface.",
    url: "https://justinsalvadorportfolio.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/jus.png",
    gallery: [
      "/images/jus.png",
      "/images/jus1.png",
      "/images/jus2.png",
      "/images/jus3.png",
      "/images/jus4.png",
      "/images/jus5.png",
      "/images/jus6.png",
    ],
    video: "/videos/jus.mp4",
  },
  {
    title: "Jake Castro Portfolio Website",
    description:
      "A personal portfolio website showcasing creative projects, skills, and design work with a modern, responsive interface.",
    url: "https://jakecastroportfolio.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/jake.png",
    gallery: [
      "/images/jake.png",
      "/images/jake1.png",
      "/images/jake2.png",
      "/images/jake3.png",
      "/images/jake4.png",
    ],
    video: "/videos/jake.mp4",
  },
  {
    title: "Javerick Arcenio Portfolio Website",
    description:
      "A personal portfolio website showcasing creative projects, skills, and design work with a modern, responsive interface.",
    url: "https://javerickarcenioportfolio.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/jav.png",
    gallery: [
      "/images/jav.png",
      "/images/jav1.png",
      "/images/jav2.png",
      "/images/jav3.png",
      "/images/jav4.png",
      "/images/jav5.png",
      "/images/jav6.png",
    ],
    video: "/videos/jav.mp4",
  },
  {
    title: "Monica Portfolio Website",
    description:
      "A personal portfolio website showcasing creative projects, skills, and design work with a modern, responsive interface.",
    url: "https://monicaaa.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/mon1.png",
    gallery: [
      "/images/mon1.png",
      "/images/mon2.png",
      "/images/mon3.png",
      "/images/mon4.png",
      "/images/mon5.png",
      "/images/mon6.png",
    ],
    video: "/videos/mon.mp4",
  },
  {
    title: "Babybella Santos Portfolio Website",
    description:
      "A personal portfolio website showcasing creative projects, skills, and design work with a modern, responsive interface.",
    url: "https://babybellasantosportfolio.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/bab.png",
    gallery: [
      "/images/bab.png",
      "/images/bab1.png",
      "/images/bab2.png",
      "/images/bab3.png",
      "/images/bab4.png",
    ],
    video: "/videos/bab.mp4",
  },
  {
    title: "Christine Mae Valencia Portfolio Website",
    description:
      "A personal portfolio website showcasing creative projects, skills, and design work with a modern, responsive interface.",
    url: "https://christinemaevalenciaportfolio.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/ch.png",
    gallery: [
      "/images/ch.png",
      "/images/ch1.png",
      "/images/ch2.png",
      "/images/ch3.png",
      "/images/ch4.png",
      "/images/ch5.png",
      "/images/ch6.png",
    ],
    video: "/videos/ch.mp4",
  },
  {
    title: "Chen Prencess Portfolio Website",
    description:
      "A personal portfolio website showcasing creative projects, skills, and design work with a modern, responsive interface.",
    url: "https://chenprencessportfolio.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/chen.png",
    gallery: [
      "/images/chen.png",
      "/images/chen1.png",
      "/images/chen2.png",
      "/images/chen3.png",
      "/images/chen4.png",
      "/images/chen5.png",
    ],
    video: "/videos/chen.mp4",
  },
  {
    title: "Patrick David Rosario Portfolio Website",
    description:
      "A personal portfolio website showcasing creative projects, skills, and design work with a modern, responsive interface.",
    url: "https://patrickdavidrosario.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/pat1.png",
    gallery: [
      "/images/pat1.png",
      "/images/pat2.png",
      "/images/pat3.png",
      "/images/pat4.png",
      "/images/pat5.png",
      "/images/pat6.png",
    ],
    video: "/videos/patrick.mp4",
  },
  {
    title: "Vincent Carl Matucabe Portfolio Website",
    description:
      "A personal portfolio website showcasing creative projects, skills, and design work with a modern, responsive interface.",
    url: "https://vincentcarlmatucabe.netlify.app/",
    category: "Web Portfolio",
    tags: ["Portfolio", "Web Design", "Frontend", "Creative"],
    image: "/images/vin1.png",
    gallery: [
      "/images/vin1.png",
      "/images/vin2.png",
      "/images/vin3.png",
      "/images/vin4.png",
      "/images/vin5.png",
    ],
    video: "/videos/vincent.mp4",
  },
  {
    title: "Customer Journey Automation",
    description:
      "Mapped and automated the entire customer journey from first touchpoint to repeat engagement and retention.",
    url: "#",
    category: "Mobile App",
    tags: ["Customer Journey", "CRM", "Email Automation"],
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop",
  },
  {
    title: "Wedding Invitation",
    description:
      "A complete wedding invitation website featuring elegant design, gallery, and event details.",
    url: "https://webweddinginvitation.netlify.app/",
    category: "Web Invitation",
    tags: ["Wedding", "Invitation", "Web Design", "Gallery"],
    image: "/images/wed.png",
    gallery: [
      "/images/wed.png",
      "/images/wed1.png",
      "/images/wed2.png",
      "/images/wed3.png",
      "/images/wed4.png",
      "/images/wed5.png",
      "/images/wed6.png",
    ],
    video: "/videos/wed.mp4",
  },
  {
    title: "Duyanan Restaurant Website",
    description:
      "A complete restaurant website featuring menu showcases, gallery, online presence, and brand identity for Duyanan Restaurant.",
    url: "https://duyananrestaurant.netlify.app/",
    category: "Websites",
    tags: ["Restaurant", "Web Design", "Branding", "Gallery"],
    image: "/images/duyan1.png",
    gallery: [
      "/images/duyan1.png",
      "/images/duyan2.png",
      "/images/duyan3.png",
      "/images/duyan4.png",
      "/images/duyan5.png",
      "/images/duyan6.png",
      "/images/duyan7.png",
      "/images/duyan8.png",
    ],
    video: "/videos/Duyanan.mp4",
  },
  {
    title: "Kainan sa Garahe Restaurant Website",
    description:
      "A complete restaurant and event venue website featuring menu showcases, gallery, online presence, and brand identity for Kainan sa Garahe.",
    url: "https://kainansagaraherestu.netlify.app/",
    category: "Websites",
    tags: ["Restaurant", "Web Design", "Branding", "Gallery"],
    image: "/images/ksg.png",
    gallery: [
      "/images/ksg.png",
      "/images/ksg1.png",
      "/images/ksg2.png",
      "/images/ksg3.png",
      "/images/ksg4.png",
      "/images/ksg5.png",
    ],
    video: "/videos/KSG.mp4",
  },
  {
    title: "Manong Gadget Store",
    description:
      "A complete e-commerce website for gadget sales featuring product showcases, catalog browsing, and online presence for Manong Gadget Store.",
    url: "https://manonggadgetstore.netlify.app/",
    category: "Websites",
    tags: ["E-commerce", "Web Design", "Gadgets", "Online Store"],
    image: "/images/manong.png",
    gallery: [
      "/images/manong.png",
      "/images/manong1.png",
      "/images/manong2.png",
      "/images/manong3.png",
      "/images/manong4.png",
      "/images/manong5.png",
    ],
    video: "/videos/manong.mp4",
  },
  {
    title: "Jlad Samgyup",
    description:
      "A complete restaurant website for a samgyupsal place featuring menu showcases, gallery, online presence, and brand identity for Jlad Samgyup.",
    url: "https://jladsamgyup.netlify.app/",
    category: "Websites",
    tags: ["Restaurant", "Web Design", "Menu", "Branding"],
    image: "/images/jlad.png",
    gallery: [
      "/images/jlad.png",
      "/images/jlad1.png",
      "/images/jlad2.png",
      "/images/jlad3.png",
      "/images/jlad4.png",
      "/images/jlad5.png",
      "/images/jlad6.png",
    ],
    video: "/videos/jlad.mp4",
  },
  {
    title: "EyirPOS System",
    description:
      "A point-of-sale system design with a clean and modern UI for retail transactions.",
    url: "#",
    category: "Graphics Design",
    tags: ["POS", "UI Design", "Graphics", "Retail"],
    image: "",
    video: "/videos/EyirPOS.mp4",
  },
  {
    title: "Hanna's Coffee Shop Menu",
    description:
      "A creatively designed menu for Hanna's Coffee Shop, featuring branding and visual identity.",
    url: "#",
    category: "Graphics Design",
    tags: ["Menu Design", "Branding", "Coffee Shop", "Graphic Design"],
    image: "/images/grap.png",
    gallery: ["/images/grap.png"],
  },
  {
    title: "YNA's DRINK Cloud Shake Poster",
    description:
      "A creatively designed poster for YNA's DRINK Cloud Shake, featuring branding and visual identity.",
    url: "#",
    category: "Graphics Design",
    tags: ["Poster Design", "Branding", "Beverage", "Graphic Design"],
    image: "/images/grap1.png",
    gallery: ["/images/grap1.png"],
  },
  {
    title: "YNA's DRINK Ice Tea Poster",
    description:
      "A creatively designed poster for YNA's DRINK Ice Tea, featuring branding and visual identity.",
    url: "#",
    category: "Graphics Design",
    tags: ["Poster Design", "Branding", "Beverage", "Graphic Design"],
    image: "/images/grap2.png",
    gallery: ["/images/grap2.png"],
  },
  {
    title: "Drivelux CARS Car For Rent Poster",
    description:
      "A creatively designed poster for Drivelux CARS car rental service, featuring branding and visual identity.",
    url: "#",
    category: "Graphics Design",
    tags: ["Poster Design", "Branding", "Car Rental", "Graphic Design"],
    image: "/images/grap3.png",
    gallery: ["/images/grap3.png"],
  },
  {
    title: "Drivelux CARS Twitch Stream Package",
    description:
      "A custom Twitch streaming package for Drivelux CARS, featuring overlays, panels, and brand identity.",
    url: "#",
    category: "Graphics Design",
    tags: ["Twitch", "Stream Package", "Overlay Design", "Graphic Design"],
    image: "/images/grap4.png",
    gallery: ["/images/grap4.png"],
  },
  {
    title: "Dana Fashion",
    description:
      "A complete fashion website showcasing collections, style gallery, online presence, and brand identity for Dana Fashion.",
    url: "https://danafashion.netlify.app/",
    category: "Websites",
    tags: ["Fashion", "Web Design", "Branding", "Gallery"],
    image: "/images/da.png",
    gallery: [
      "/images/da.png",
      "/images/da1.png",
      "/images/da2.png",
      "/images/da3.png",
      "/images/da4.png",
      "/images/da5.png",
    ],
    video: "/videos/dana.mp4",
  },
];

const experience = [
  {
    role: "Customer Service Representative — Arvato Bertelsmann / Majorel, Alabang",
    dates: "Feb 2019 - Apr 2019",
    focus: [
      "Resolved customer inquiries promptly to maintain high satisfaction and ensure clear communication throughout the support process.",
      "Processed product returns and exchanges accurately to uphold inventory integrity and streamline operational workflow.",
      "Collaborated with cross-functional teams to address service issues, improving resolution speed and customer retention.",
      "Documented customer interactions precisely to support quality assurance and facilitate continuous service improvements.",
      "Identified and escalated complex concerns to appropriate departments, reducing resolution time and enhancing customer trust.",
    ],
  },
  {
    role: "Customer Service Representative — Alorica by the Bay, Pasay City",
    dates: "Apr 2019 - Jun 2019",
    focus: [
      "Handled customer inquiries and resolved issues promptly, ensuring high levels of satisfaction and improved customer retention.",
      "Processed orders and returns accurately, maintaining data integrity and reducing processing errors.",
      "Collaborated with internal teams to address complex customer concerns, enhancing communication and resolution efficiency.",
      "Maintained compliance with company policies and regulatory standards to secure operational consistency and customer trust.",
      "Optimized call flow by prioritizing requests effectively, resulting in decreased wait times and increased throughput.",
    ],
  },
  {
    role: "Seller Driver Support — Amazon Manila (MNL12), Pasay City",
    dates: "Jul 2019 - Feb 2020",
    focus: [
      "Processed delivery issues to ensure timely resolution and maintain consistent service quality for sellers and customers.",
      "Monitored safety compliance during delivery operations to uphold regulatory standards and reduce incident risks.",
      "Facilitated communication between drivers and support teams to improve information flow and minimize delays.",
      "Analyzed delivery data to identify patterns and recommend operational adjustments that enhance route efficiency.",
      "Coordinated with cross-functional teams to implement process improvements that increase driver productivity and customer satisfaction.",
    ],
  },
  {
    role: "Disability Nurse Clinician Band Level A-1 — EXL Philippines, Pasay City",
    dates: "Feb 2020 - Feb 2023",
    focus: [
      "Conducted assessments of disability claims to ensure accurate determination of eligibility and compliance with regulatory standards.",
      "Collaborated with multidisciplinary teams to develop individualized care plans that optimize patient outcomes and service delivery.",
      "Monitored patient progress and adjusted nursing interventions to maintain safety and improve rehabilitation effectiveness.",
      "Reviewed clinical documentation to uphold quality assurance and support audit readiness within disability case management.",
      "Facilitated communication between healthcare providers and stakeholders to enhance coordination and streamline claim resolution.",
    ],
  },
  {
    role: "Technical Telecommunications Support (Associate Coach) — iQor Philippines (RMS Collect), Dasmariñas",
    dates: "Mar 2023 - Oct 2025",
    focus: [
      "Resolved complex telecommunications issues promptly to improve system uptime and enhance overall customer satisfaction.",
      "Monitored network performance metrics to ensure compliance with quality standards and maintain reliable service delivery.",
      "Collaborated with cross-functional teams to align troubleshooting procedures with operational goals and reduce incident recurrence.",
      "Developed training materials to boost team proficiency and accelerate resolution times in technical support scenarios.",
      "Coordinated technical training sessions to enhance associate skill sets, resulting in increased accuracy and consistency in telecommunications support tasks.",
      "Facilitated knowledge sharing sessions that improved associate problem-solving capabilities, leading to more consistent adherence to technical protocols and reduced errors.",
      "Enhanced troubleshooting documentation accuracy, enabling faster knowledge transfer and increasing overall process reliability within the telecommunications support team.",
    ],
  },
  {
    role: "Technical Support Expert (Tech Coach) — Asurion, Nuvali, Santa Rosa, Laguna",
    dates: "Oct 2025 - Mar 2026",
    focus: [
      "Coordinated technical training sessions to enhance team proficiency and improve resolution accuracy during customer support interactions.",
      "Developed troubleshooting frameworks that streamlined issue diagnosis, reducing average time-to-resolution for complex technical problems.",
      "Monitored adherence to quality standards, ensuring compliance with company policies and improving overall customer satisfaction.",
      "Collaborated with cross-functional teams to implement feedback-driven improvements, increasing support process efficiency and reliability.",
      "Analyzed recurring technical issues to identify root causes, enabling proactive solutions that minimized system downtime.",
    ],
  },
];


const fadeUpVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-medium uppercase tracking-[0.35em] text-[rgba(245,242,238,0.5)]">
      {children}
    </p>
  );
}

function Button({
  children,
  href,
  variant = "primary",
}: {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary";
}) {
  return (
    <a
      href={href}
      className={
        variant === "primary"
          ? "cursor-target group inline-flex items-center justify-center gap-3 border border-[#A78873] bg-[#A78873] px-6 py-4 text-sm font-medium text-[#171614] transition duration-300 hover:bg-[#F5F2EE] hover:border-[#F5F2EE]"
          : "cursor-target group inline-flex items-center justify-center gap-3 border border-[rgba(245,242,238,0.18)] px-6 py-4 text-sm font-medium text-[#F5F2EE] transition duration-300 hover:border-[#A78873] hover:bg-[rgba(167,136,115,0.08)]"
      }
    >
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

function HeroSection({
  title = "Efficient Administrative Support for Your Business",
  description = "I provide reliable virtual assistance, administrative support, and organized systems to help businesses stay on top of daily operations and work more efficiently.",
  image = "/images/hero.png",
  calendlyUrl = "https://calendly.com/jhiyo/30min",
  calendlyLabel = "Schedule a Discovery Call",
  cvUrl = "/pdf/Jedidiuh Ibanez.pdf",
  cvLabel = "Download CV",
}: {
  title?: string;
  description?: string;
  image?: string;
  calendlyUrl?: string;
  calendlyLabel?: string;
  cvUrl?: string;
  cvLabel?: string;
}) {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const titleY = useTransform(scrollY, [0, 600], [0, -120]);
  const imageY = useTransform(scrollY, [0, 600], [0, -60]);
  const scale = useTransform(scrollY, [0, 600], [1, 0.95]);

  return (
    <section id="home" className="relative h-screen">
      <div className="absolute inset-0 z-0">
        <Ferrofluid
          colors={['#A78873', '#C4A882', '#8B6B4F']}
          backgroundColor="#171614"
          speed={0.3}
          scale={2}
          turbulence={0.5}
          fluidity={0.1}
          rimWidth={0.15}
          sharpness={3}
          shimmer={0.5}
          glow={1.5}
          flowDirection="down"
          opacity={0.5}
          mouseInteraction={true}
          mouseStrength={1}
          mouseRadius={0.3}
        />
      </div>
      <motion.div
        style={{ opacity, scale }}
        className="sticky top-0 h-screen flex flex-col items-end z-10 pointer-events-none pt-32"
      >
        <div className="mx-auto grid w-full max-w-7xl items-end gap-12 px-5 pb-24 md:pb-32 lg:grid-cols-[1fr_0.64fr] lg:px-8">
          <motion.div
            style={{ y: titleY }}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="pb-12 lg:pb-24"
          >
            <h1 className="max-w-5xl text-5xl font-semibold leading-[0.94] tracking-[-0.055em] text-[#F5F2EE] md:text-7xl lg:text-8xl">
              <WaveText text={title} />
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-[rgba(245,242,238,0.75)] md:text-xl">
              {description}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row pointer-events-auto">
              <Button href={calendlyUrl}>
                {calendlyLabel}
              </Button>
              <a
                href={cvUrl}
                download
                className="cursor-target group inline-flex items-center justify-center gap-3 border border-[rgba(245,242,238,0.18)] px-6 py-4 text-sm font-medium text-[#F5F2EE] transition duration-300 hover:border-[#A78873] hover:bg-[rgba(167,136,115,0.08)]"
              >
                {cvLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>

          <motion.div
            style={{ y: imageY }}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
            className="relative mx-auto h-[40vh] min-h-[280px] w-full max-w-[520px] self-end sm:h-[48vh] sm:min-h-[420px] lg:h-[78vh] group pointer-events-auto"
          >
            <div className="absolute inset-x-8 bottom-0 top-12 border border-[#745D4B]/55" />
            {/* BorderGlow wrapper on desktop only; plain img on mobile */}
            <div className="hidden sm:block absolute inset-0 h-full w-full">
              <BorderGlow
                backgroundColor="transparent"
                borderRadius={0}
                glowColor="40 80 80"
                colors={["#A78873", "#c084fc", "#f472b6"]}
                edgeSensitivity={20}
                glowRadius={20}
                glowIntensity={0.5}
                coneSpread={30}
                className="absolute inset-0 h-full w-full"
              >
                <img
                  src={image}
                  alt="Jedidiuh Ibanez, General Virtual Assistant"
                  className="flex-1 min-h-0 w-full h-full object-cover object-center mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500"
                  loading="eager"
                />
              </BorderGlow>
            </div>
            <img
              src={image}
              alt="Jedidiuh Ibanez, General Virtual Assistant"
              className="sm:hidden block w-full h-full object-cover object-center"
              loading="eager"
            />
            <div className="absolute inset-x-0 bottom-0 top-0 bg-[#3E3025]/15 sm:bg-[#3E3025]/30 shadow-2xl shadow-black/40 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171614] via-transparent to-transparent opacity-0 sm:opacity-100 group-hover:opacity-0 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#171614] to-transparent opacity-0 sm:opacity-100 group-hover:opacity-0 transition-opacity duration-500 pointer-events-none" />
          </motion.div>
        </div>
      </motion.div>


    </section>
  );
}

function AboutSection({
  aboutLabel = "About",
  bio = "I am a dedicated, hardworking professional committed to becoming a reliable, valuable team member. With proven customer service experience, I excel at building strong communication and lasting client relationships. I am adept at handling diverse needs with professionalism, following structured processes while remaining flexible to unique situations. My strengths in communication, problem-solving, and multitasking allow me to enhance client satisfaction and support operational efficiency. Above all, I am driven to contribute to business growth by delivering consistent quality service and fostering customer loyalty.",
  image = "/images/about.png",
}: {
  aboutLabel?: string;
  bio?: string;
  image?: string;
}) {
  const imageWrapRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ["start end", "end start"],
  });

  const imageX = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <section id="about" className="relative bg-[#1c1a17] overflow-hidden">
      {/* Portrait — above text on mobile, floating right on desktop */}
      <motion.div
        ref={imageWrapRef}
        style={{ x: imageX }}
        className="relative w-full md:absolute md:right-0 md:top-0 md:bottom-0 md:w-auto flex items-center justify-center md:justify-end md:opacity-100 pt-[50px] md:pt-0"
      >
        <img
          src={image}
          alt="Jedidiuh Ibanez — About"
          className="h-auto max-h-[90vh] w-full object-contain object-center md:h-auto md:w-auto md:object-contain md:object-bottom md:max-h-[100vh] lg:max-h-[110vh]"
          loading="lazy"
        />
      </motion.div>

      {/* Text — below image on mobile, floats on top on desktop */}
      <div className="relative z-10 mx-auto max-w-[1600px] px-4 py-8 md:py-16 lg:h-screen lg:px-6 lg:py-0">
        <div className="flex h-full flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-base font-bold uppercase tracking-[2px] text-[#A78873] lg:text-lg"
          >
            {aboutLabel}
          </motion.p>

          <ScrollFloat
            animationDuration={0.5}
            ease="power2.out"
            scrollStart="top bottom"
            scrollEnd="top center"
            stagger={0.015}
            containerClassName="mt-4 font-[family-name:var(--font-bebas)] text-[clamp(7rem,22vw,20rem)] font-bold uppercase leading-[0.85] text-[#F5F2EE] sm:whitespace-nowrap"
          >
            About Me
          </ScrollFloat>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="mt-8 max-w-[900px]"
          >
            <p className="text-lg leading-[1.6] text-justify text-[rgba(245,242,238,0.75)] lg:text-xl">
              {bio}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection({
  experiences: expList = experience,
}: {
  experiences?: Array<{ role: string; company?: string; dates: string; focus: string[] }>;
}) {
  return (
    <section id="experience" className="relative overflow-hidden w-full py-28">

      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
        <div className="relative z-10">
          <SectionLabel>Experience</SectionLabel>
          <TextReveal
            as="h2"
            text="Professional Experience"
            className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-[#F5F2EE] md:text-6xl"
            color="#F5F2EE"
            hoverColor="#A78873"
          />
        </div>

        <div className="relative z-10 border-l border-[#745D4B] pl-8">
          {expList.map((exp) => (
            <div key={exp.role} className="relative pb-12 last:pb-0">
              <span className="absolute -left-[41px] top-1 h-4 w-4 border border-[#A78873] bg-[#171614]" />
              <p className="text-sm text-[#A78873]">{exp.dates}</p>
              <h3 className="mt-3 text-2xl font-semibold text-[#F5F2EE]">{exp.role}</h3>
              <ul className="mt-4 max-w-2xl space-y-2 text-[rgba(245,242,238,0.68)]">
                {exp.focus.map((point, i) => (
                  <li key={i} className="flex gap-3 leading-7">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A78873]/60" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Toast({ message, type, onClose }: { message: string; type: "success" | "error"; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, x: "-50%" }}
      animate={{ opacity: 1, y: 0, x: "-50%" }}
      exit={{ opacity: 0, y: -20, x: "-50%" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="fixed top-6 left-1/2 z-[9999] flex items-center gap-3 px-6 py-4 shadow-2xl shadow-black/40 backdrop-blur-sm"
      style={{
        background: type === "success" ? "rgba(34, 197, 94, 0.15)" : "rgba(239, 68, 68, 0.15)",
        border: `1px solid ${type === "success" ? "rgba(34, 197, 94, 0.3)" : "rgba(239, 68, 68, 0.3)"}`,
        borderRadius: "2px",
      }}
    >
      {type === "success" ? (
        <CheckCircle className="h-5 w-5 text-green-400 shrink-0" />
      ) : (
        <AlertCircle className="h-5 w-5 text-red-400 shrink-0" />
      )}
      <span className="text-sm text-[#F5F2EE]">{message}</span>
      <button onClick={onClose} className="ml-2 text-[rgba(245,242,238,0.4)] hover:text-[#F5F2EE] transition shrink-0">
        <X className="h-4 w-4" />
      </button>
    </motion.div>
  );
}

function ContactSection({
  contactInfo,
  socialLinks: customSocialLinks,
}: {
  contactInfo?: {
    emailPrimary?: string;
    emailSecondary?: string;
    emailTertiary?: string;
    phone?: string;
    viber?: string;
    whatsapp?: string;
    calendlyUrl?: string;
  };
  socialLinks?: Array<{ icon: React.ReactNode; href: string; label: string }>;
}) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setToast(null);

    try {
      const { error } = await supabase.from("contact_submissions").insert({
        name,
        email,
        company,
        project_type: projectType,
        budget,
        message,
      });
      if (error) throw error;
      setToast({ message: "Message sent! Check your email for a confirmation.", type: "success" });
      setName("");
      setCompany("");
      setEmail("");
      setProjectType("");
      setBudget("");
      setMessage("");
    } catch {
      setToast({ message: "Failed to send. Please try again or email me directly.", type: "error" });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-20 -mt-[2px]">
      <AnimatePresence>
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>
      <div className="absolute inset-0">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>
      <div
        className="absolute inset-0 bg-[#171614]/60 z-10"
        style={{ top: "-1px", bottom: "-1px" }}
      />

      <div className="relative z-20 mx-auto grid max-w-7xl gap-16 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <SectionLabel>Next step</SectionLabel>
          <TextReveal
            as="h2"
            text="Ready to Build a More Efficient Business?"
            className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-[#F5F2EE] md:text-6xl"
            color="#F5F2EE"
            hoverColor="#A78873"
          />
          <p className="mt-7 text-lg leading-8 text-[rgba(245,242,238,0.72)]">
            Let's discuss how virtual assistance and administrative support can help
            your business run more smoothly.
          </p>

          <div className="border-t border-[rgba(245,242,238,0.08)] pt-10">
            <p className="text-sm uppercase tracking-[0.28em] text-[rgba(245,242,238,0.4)] mb-6">
              Get in touch
            </p>
            <div className="space-y-5">
              <div className="group flex items-center gap-4 text-[rgba(245,242,238,0.72)]">
                <div className="flex h-12 w-12 items-center justify-center border border-[rgba(245,242,238,0.1)] bg-[rgba(245,242,238,0.03)] transition group-hover:border-[#A78873]/30 group-hover:bg-[#A78873]/5">
                  <Mail className="h-5 w-5 text-[#A78873]" />
                </div>
                <div>
                  <p className="text-xs text-[rgba(245,242,238,0.4)]">Email</p>
                  <a href={`https://outlook.live.com/mail/0/deeplink/compose?to=${contactInfo?.emailPrimary || "jedidiuhibanez@outlook.com"}`} target="_blank" rel="noopener noreferrer" className="block text-sm transition hover:text-[#A78873]">{contactInfo?.emailPrimary || "jedidiuhibanez@outlook.com"}</a>
                  <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${contactInfo?.emailSecondary || "jedidiuhibanez@gmail.com"}`} target="_blank" rel="noopener noreferrer" className="block text-sm transition hover:text-[#A78873]">{contactInfo?.emailSecondary || "jedidiuhibanez@gmail.com"}</a>
                  <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${contactInfo?.emailTertiary || "Jedidiuh.ibanez@icloud.com"}`} target="_blank" rel="noopener noreferrer" className="block text-sm transition hover:text-[#A78873]">{contactInfo?.emailTertiary || "Jedidiuh.ibanez@icloud.com"}</a>
                </div>
              </div>

              <a
                href={`tel:${contactInfo?.phone || "+639985962001"}`}
                className="group flex items-center gap-4 text-[rgba(245,242,238,0.72)] transition hover:text-[#A78873]"
              >
                <div className="flex h-12 w-12 items-center justify-center border border-[rgba(245,242,238,0.1)] bg-[rgba(245,242,238,0.03)] transition group-hover:border-[#A78873]/30 group-hover:bg-[#A78873]/5">
                  <Phone className="h-5 w-5 text-[#A78873]" />
                </div>
                <div>
                  <p className="text-xs text-[rgba(245,242,238,0.4)]">Phone</p>
                  <p className="text-sm">{contactInfo?.phone || "09985962001"}</p>
                </div>
              </a>


              <a
                href={`viber://chat?number=%2B${(contactInfo?.viber || "639985062001").replace(/^0+/, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 text-[rgba(245,242,238,0.72)] transition hover:text-[#A78873]"
              >
                <div className="flex h-12 w-12 items-center justify-center border border-[rgba(245,242,238,0.1)] bg-[rgba(245,242,238,0.03)] transition group-hover:border-[#A78873]/30 group-hover:bg-[#A78873]/5">
                  <svg
                    className="h-5 w-5 text-[#A78873]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M11.39 0C5.066 0 5.8 4.663 5.8 4.663l.008 4.056s-.27-.546-1.256-.546c-1.11 0-1.138.986-1.138.986S2 21.674 5.526 24c1.612 1.037 3.672-.35 3.672-.35l2.04-2.994s-1.416 1.764-3.76 1.094c-2.872-.83-5.37-4.11-5.494-4.266-.258-.33-2.1-3.01-2.1-5.942 0-3.674 2.122-6.874 5.54-6.874 2.37 0 3.548 1.018 3.548 1.018S9.36 5.2 11.4 5.2c2.038 0 2.85.88 2.85.88s.83-1.02 2.784-1.02c.888 0 1.72.194 2.352.64.17.118.33.254.476.404C20.694 6.654 21.4 8.438 21.4 8.438s.466-1.366 1.678-1.366c.808 0 1.446.436 1.446.436S24 10.626 24 13.24c0 5.19-2.924 10.76-10.838 10.76-4.812 0-8.74-2.044-8.74-2.044S2.24 23.996.834 23.996c-1.65 0-1.316-2.096-1.316-2.096S-.58 13.664 2.684 8.382C4.538 5.378 7.7 2.7 11.39 2.7V0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[rgba(245,242,238,0.4)]">Viber</p>
                  <p className="text-sm">{contactInfo?.viber || "+639985062001"}</p>
                </div>
              </a>

              <a
                href={`https://wa.me/${contactInfo?.whatsapp || "639985062001"}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 text-[rgba(245,242,238,0.72)] transition hover:text-[#A78873]"
              >
                <div className="flex h-12 w-12 items-center justify-center border border-[rgba(245,242,238,0.1)] bg-[rgba(245,242,238,0.03)] transition group-hover:border-[#A78873]/30 group-hover:bg-[#A78873]/5">
                  <svg
                    className="h-5 w-5 text-[#A78873]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[rgba(245,242,238,0.4)]">WhatsApp</p>
                  <p className="text-sm">{contactInfo?.whatsapp || "+639985062001"}</p>
                </div>
              </a>
            </div>
          </div>

          <div className="mt-10 flex gap-4">
            {(customSocialLinks || []).map((link, i) => (
              <a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-target flex h-11 w-11 items-center justify-center border border-[rgba(245,242,238,0.1)] bg-[rgba(245,242,238,0.03)] text-[rgba(245,242,238,0.6)] transition hover:border-[#A78873]/50 hover:bg-[#A78873]/10 hover:text-[#A78873]"
              >
                {link.icon}
              </a>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4">
            <a
              href={contactInfo?.calendlyUrl || "https://calendly.com/jhiyo/30min"}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-target group inline-flex items-center justify-center gap-3 border border-[#A78873] bg-[#A78873] px-6 py-4 text-sm font-medium text-[#171614] transition duration-300 hover:bg-[#F5F2EE] hover:border-[#F5F2EE]"
            >
              Schedule a Discovery Call
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

          </div>
        </div>

        <div className="relative">
          <BorderGlow
            backgroundColor="#1c1a17"
            borderRadius={4}
            glowColor="40 80 80"
            colors={["#A78873", "#c084fc", "#f472b6"]}
            edgeSensitivity={30}
            glowRadius={30}
            glowIntensity={0.6}
            coneSpread={25}
          >
            <form
              className="relative p-5 sm:p-8 md:p-10"
              onSubmit={handleSubmit}
            >
              <div className="mb-8">
                <p className="text-sm uppercase tracking-[0.28em] text-[#A78873]">
                  Send a message
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-[#F5F2EE]">
                  Let's start a project
                </h3>
                <p className="mt-2 text-sm text-[rgba(245,242,238,0.5)]">
                  Fill out the form below and I'll get back to you within 24 hours.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <Input
                  label="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
                <Input
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                />
                <Input
                  label="Company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Your company"
                />
                <Input
                  label="Project Type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  placeholder="e.g., Website, Automation"
                />
                <div className="md:col-span-2">
                  <Input
                    label="Budget Range"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="e.g., $1,000 - $5,000"
                  />
                </div>
                <div className="md:col-span-2">
                  <Textarea
                    label="Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project..."
                    rows={5}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={sending}
                className="cursor-target mt-8 inline-flex w-full items-center justify-center gap-3 bg-[#A78873] px-6 py-4 text-sm font-semibold text-[#171614] transition duration-300 hover:bg-[#F5F2EE] hover:shadow-lg hover:shadow-[#A78873]/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sending ? "Sending..." : "Send Inquiry"} <Send className="h-4 w-4" />
              </button>

              <p className="mt-4 text-center text-xs text-[rgba(245,242,238,0.35)]">
                I respect your privacy. No spam, ever.
              </p>
            </form>
          </BorderGlow>
        </div>
      </div>
    </section>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={scrollToTop}
          aria-label="Back to top"
          className="cursor-target fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center border border-[#A78873] bg-[#171614] text-[#A78873] shadow-lg shadow-black/30 transition duration-300 hover:bg-[#A78873] hover:text-[#171614] md:bottom-8 md:right-8"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

const welcomeMessages = [
  "Tuloy po kayo!",
  "Please come in",
  "どうぞお入りください",
  "Pasukan",
  "Pase, por favor",
];

function SplashScreen() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % welcomeMessages.length);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] grid place-items-center bg-[#171614]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(116,93,75,0.15),transparent_60%)]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative text-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <p className="text-xs uppercase tracking-[0.5em] text-[rgba(245,242,238,0.4)] mb-4">
            Welcome to my portfolio
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#F5F2EE] md:text-5xl">
            Jedidiuh Ibanez
          </h1>
          <p className="mt-3 text-sm uppercase tracking-[0.35em] text-[#A78873]">
            General Virtual Assistant
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 h-8 overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="text-lg text-[rgba(245,242,238,0.6)] md:text-xl"
            >
              {welcomeMessages[index]}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-10 flex justify-center"
        >
          <div className="h-px w-32 overflow-hidden bg-[rgba(245,242,238,0.12)]">
            <motion.div
              className="h-full bg-gradient-to-r from-transparent via-[#A78873] to-transparent"
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function OvalReveal({ href }: { href: string }) {
  useEffect(() => {
    window.location.href = href;
  }, [href]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-end justify-center pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <motion.div
        className="w-[300vw] aspect-[3/1] bg-[#A78873] rounded-[50%]"
        initial={{ scaleY: 0, y: "100%" }}
        animate={{ scaleY: 1, y: "85%" }}
        exit={{ scaleY: 0, y: "100%" }}
        transition={{ duration: 0.5, ease: [0.6, 0, 0.2, 1] }}
        style={{ transformOrigin: "bottom center" }}
      />
    </motion.div>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [siteSettings, setSiteSettings] = useState<any>(null);
  const [experiences, setExperiences] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [socialLinks, setSocialLinks] = useState<any[]>([]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) window.location.href = "/admin.html";
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
      if (session) window.location.href = "/admin.html";
    });
    return () => listener?.subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setShowAdmin(false);
  };

  useEffect(() => {
    const returning = sessionStorage.getItem("returnFromProjects");
    if (returning) {
      sessionStorage.removeItem("returnFromProjects");
      setShowSplash(false);
      return;
    }
    const timer = window.setTimeout(() => setShowSplash(false), 600);
    return () => window.clearTimeout(timer);
  }, []);

  const getSocialIcon = (platform: string): React.ReactNode => {
    const lower = platform.toLowerCase();
    if (lower.includes("linkedin")) {
      return (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    }
    if (lower.includes("facebook")) {
      return (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    }
    if (lower.includes("instagram")) {
      return (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      );
    }
    if (lower.includes("twitter") || lower.includes("x")) {
      return (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    }
    if (lower.includes("youtube")) {
      return (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    }
    if (lower.includes("github")) {
      return (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
        </svg>
      );
    }
    return <Mail className="h-5 w-5" />;
  };

  const fetchContent = useCallback(async () => {
    try {
      const [settingsRes, experiencesRes, testimonialsRes, socialLinksRes] = await Promise.all([
        supabase.from("site_settings").select("*").eq("id", 1).single(),
        supabase.from("experiences").select("*").order("sort_order", { ascending: true }),
        supabase.from("testimonials").select("*").order("sort_order", { ascending: true }),
        supabase.from("social_links").select("*").order("sort_order", { ascending: true }),
      ]);

      if (settingsRes.data) setSiteSettings(settingsRes.data);

      if (experiencesRes.data) {
        setExperiences(
          experiencesRes.data.map((exp: any) => ({
            role: (exp.position || "") + (exp.company ? ` — ${exp.company}` : ""),
            company: exp.company || "",
            dates: exp.period || "",
            focus: (exp.description || "").split("\n").filter((l: string) => l.trim()),
          }))
        );
      }

      if (testimonialsRes.data) {
        setTestimonials(
          testimonialsRes.data.map((t: any) => ({
            quote: t.quote,
            author: t.author,
            role: t.role,
            company: t.company,
            image: t.image,
          }))
        );
      }

      if (socialLinksRes.data) {
        setSocialLinks(
          socialLinksRes.data.map((sl: any) => ({
            icon: getSocialIcon(sl.platform || ""),
            href: sl.url,
            label: sl.label,
          }))
        );
      }

      setLoaded(true);
    } catch (err) {
      console.error("Failed to fetch content:", err);
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    fetchContent();
  }, [fetchContent]);

  return (
    <ClickSpark sparkColor="#A78873" sparkSize={10} sparkRadius={15} sparkCount={8} duration={400}>
    <div className="min-h-screen bg-[#171614] text-[#F5F2EE] selection:bg-[#A78873] selection:text-[#171614]">
      <AnimatePresence>
        {showSplash && <SplashScreen />}
      </AnimatePresence>

      <KineticNavigation
        isLoggedIn={isLoggedIn}
        onOpenDashboard={() => setShowAdmin(true)}
        onLogout={handleLogout}
      />

      <AdminDashboard isOpen={showAdmin} onClose={() => setShowAdmin(false)} onLogout={handleLogout} />

      <main>
        {loaded ? (
          <>
            <HeroSection
              title={siteSettings?.hero_title}
              description={siteSettings?.hero_description}
              image={siteSettings?.hero_image}
              calendlyUrl={siteSettings?.calendly_url}
              calendlyLabel={siteSettings?.calendly_label}
              cvUrl={siteSettings?.cv_url}
              cvLabel={siteSettings?.cv_label}
            />
            <AboutSection
              aboutLabel={siteSettings?.about_label}
              bio={siteSettings?.about_bio}
              image={siteSettings?.about_image}
            />
            <ExperienceSection experiences={experiences} />
            <Testimonial testimonials={testimonials} />
            <ContactSection
              contactInfo={{
                emailPrimary: siteSettings?.contact_email_primary,
                emailSecondary: siteSettings?.contact_email_secondary,
                emailTertiary: siteSettings?.contact_email_tertiary,
                phone: siteSettings?.contact_phone,
                viber: siteSettings?.contact_viber,
                whatsapp: siteSettings?.contact_whatsapp,
                calendlyUrl: siteSettings?.calendly_url,
              }}
              socialLinks={socialLinks}
            />
          </>
        ) : null}
      </main>

      <ChatbotModal />
      <BackToTop />

      {loaded && (
      <Footer
        brandName={siteSettings?.site_name || "Jedidiuh Ibanez"}
        brandDescription={siteSettings?.footer_description || "General Virtual Assistant providing administrative support, document management, data entry, email and calendar management, and reliable virtual assistance services."}
        socialLinks={socialLinks.length > 0 ? socialLinks : [
          {
            icon: (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            ),
            href: "https://www.linkedin.com/in/jedidiuh-iba%C3%B1ez-b31013327/",
            label: "LinkedIn",
          },
          {
            icon: (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            ),
            href: "https://www.facebook.com/Jhiyoooo/",
            label: "Facebook",
          },
          {
            icon: (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            ),
            href: "https://www.instagram.com/jhiyoooooo/?hl=en",
            label: "Instagram",
          },

          {
            icon: <Mail className="w-6 h-6" />,
            href: "https://mail.google.com/mail/?view=cm&fs=1&to=jedidiuhibanez@gmail.com",
            label: "Email",
          },
        ]}
        navLinks={[
          { label: "Contact", href: "#contact" },
        ]}
        brandIcon={
          <img
            src="/images/hero.png"
            alt="Jedidiuh Ibanez"
            className="w-full h-full object-cover rounded-2xl"
          />
        }
      />
      )}
    </div>
    </ClickSpark>
  );
}
