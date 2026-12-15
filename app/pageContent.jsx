import { Link } from "react-router";
import InnerPage from "./components/InnerPage";

const pages = {
  about: {
    number: "01",
    eyebrow: "WHO WE ARE",
    title: "Technology with",
    accent: "a purpose.",
    description: "VEXORA TECHNOLOGIES focuses on building useful, thoughtful and modern digital experiences for businesses and ambitious ideas.",
    sections: [
      { title: "Our vision", description: "To make digital possibilities accessible through practical technology and thoughtful design." },
      { title: "Our mission", description: "To help businesses establish and improve their digital presence through reliable development." },
      { title: "Our values", description: "We value clarity, continuous learning, honest communication and meaningful solutions." }
    ]
  },
  services: {
    number: "02",
    eyebrow: "WHAT WE DO",
    title: "Digital services.",
    accent: "Real solutions.",
    description: "Explore our digital services, from professional websites to custom software and business-focused solutions.",
    sections: [
      { title: "Web development", description: "Modern, responsive websites for businesses and service providers.", items: ["Business websites", "Landing pages", "Portfolio websites", "Website redesign"] },
      { title: "Software solutions", description: "Custom web applications and dashboards for business workflows.", items: ["Web applications", "Admin dashboards", "Database integration"] },
      { title: "Digital solutions", description: "Practical digital support to strengthen your online presence.", items: ["Digital presence planning", "Website maintenance", "Technical support"] }
    ]
  },
  "web-development": {
    number: "03",
    eyebrow: "WEB DEVELOPMENT",
    title: "Your business.",
    accent: "Built for web.",
    description: "Responsive websites that communicate your value and help customers connect with your business.",
    sections: [
      { title: "Business websites", description: "Professional websites for companies and local businesses." },
      { title: "Landing pages", description: "Focused pages designed to explain an offer and guide visitors." },
      { title: "Custom experiences", description: "Tailored interfaces and features based on your requirements." },
      { title: "Responsive design", description: "Experiences designed for desktop, tablet and mobile screens." }
    ]
  },
  "software-solutions": {
    number: "04",
    eyebrow: "SOFTWARE SOLUTIONS",
    title: "Ideas into",
    accent: "applications.",
    description: "Purpose-built web software that helps businesses organize information and simplify processes.",
    sections: [
      { title: "Web applications", description: "Interactive browser-based applications developed around business needs." },
      { title: "Admin dashboards", description: "Centralized interfaces for managing records and information." },
      { title: "Database integration", description: "Connect applications with structured data and workflows." },
      { title: "Custom functionality", description: "Features planned according to each project's requirements." }
    ]
  },
  "digital-solutions": {
    number: "05",
    eyebrow: "DIGITAL SOLUTIONS",
    title: "Move your",
    accent: "business forward.",
    description: "Build a stronger digital foundation with practical solutions for your business.",
    sections: [
      { title: "Digital presence", description: "Establish a professional online identity for your business." },
      { title: "Business planning", description: "Identify digital opportunities based on your goals." },
      { title: "Maintenance", description: "Keep digital products updated through agreed support." },
      { title: "Improvement", description: "Evolve existing digital experiences as requirements change." }
    ]
  },
  work: {
    number: "06",
    eyebrow: "SELECTED WORK",
    title: "Built with",
    accent: "curiosity.",
    description: "Explore selected projects demonstrating our approach to web development and digital experiences.",
    sections: [
      { title: "PropertyHub", description: "A property listing platform concept with public browsing, search filters and an administrative publishing workflow.", items: ["Property listings", "Search and filters", "Admin dashboard", "Supabase integration"] },
      { title: "Cedarstone Hospitality Group", description: "A hospitality-focused website project designed to present a brand and its services." }
    ]
  },
  "case-studies": {
    number: "07",
    eyebrow: "PROJECT STORIES",
    title: "Ideas in",
    accent: "practice.",
    description: "A closer look at selected development projects and the features built into each experience.",
    sections: [
      { title: "PropertyHub", description: "Explores property listings, search filters and administrative publishing in one web platform." },
      { title: "Cedarstone", description: "Explores a structured digital presence for a hospitality brand with responsive layouts." },
      { title: "Transparency", description: "These are selected portfolio projects, not claims of verified client case studies." }
    ]
  },
  process: {
    number: "08",
    eyebrow: "OUR PROCESS",
    title: "Clear steps.",
    accent: "Better outcomes.",
    description: "A straightforward approach built around understanding requirements and communicating throughout development.",
    sections: [
      { title: "01 â€” Discover", description: "Discuss your idea, business goals and requirements." },
      { title: "02 â€” Plan", description: "Define scope, features and project expectations." },
      { title: "03 â€” Develop", description: "Build the experience and implement functionality." },
      { title: "04 â€” Review", description: "Gather feedback and make agreed refinements." },
      { title: "05 â€” Deliver", description: "Prepare the completed work for handover." }
    ]
  },
  careers: {
    number: "09",
    eyebrow: "GROW WITH VEXORA",
    title: "Learn. Connect.",
    accent: "Grow.",
    description: "Explore the VEXORA Growth Associate Program (VGAP), an independent remote opportunity to learn client acquisition.",
    sections: [
      { title: "About VGAP", description: "Associates participate in prospect research, outreach, communication, follow-ups and deal closing." },
      { title: "Commission", description: "The current program offers 10% commission for personally closed deals. It can increase to 15% when monthly eligible collected revenue reaches PKR 200,000. Commission is tied to cleared client payments." },
      { title: "Who can apply?", description: "Applicants aged 18 or above are welcome. Students, freshers and beginners may apply." },
      { title: "Important information", description: "VGAP is independent commission-based work, not salaried employment. There is no fixed salary, guaranteed income, joining fee or recruitment-based commission." }
    ],
    ctaTitle: "Ready to take the first step?",
    ctaText: "Submit your application through our official application form.",
    ctaUrl: "https://forms.gle/VqfAoXUHgnspWqh49",
    ctaLabel: "Apply for VGAP"
  },
  faqs: {
    number: "10",
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    title: "Questions?",
    accent: "We've got answers.",
    description: "Useful information about our services, projects and associate program.",
    sections: [
      { title: "What does VEXORA do?", description: "We focus on website development, web applications, admin dashboards and digital solutions." },
      { title: "Can I discuss a custom project?", description: "Yes. Contact us with your idea and requirements." },
      { title: "Do you work internationally?", description: "We welcome inquiries from Pakistan and international markets." },
      { title: "How do I start a project?", description: "Reach out through our contact page or WhatsApp." },
      { title: "Is VGAP a salaried job?", description: "No. It is an independent commission-based opportunity." },
      { title: "Is there a joining fee?", description: "No. VGAP does not charge a joining fee." }
    ]
  },
  contact: {
    number: "11",
    eyebrow: "CONTACT US",
    title: "Let's build",
    accent: "something great.",
    description: "Have a project idea or a question about VEXORA TECHNOLOGIES? Start a conversation.",
    sections: [
      { title: "Email", description: "hassan.website.dev@gmail.com", linkUrl: "mailto:hassan.website.dev@gmail.com", linkLabel: "Send an Email" },
      { title: "WhatsApp", description: "Connect with us directly to discuss your requirements.", linkUrl: "https://wa.me/923254081009", linkLabel: "Chat on WhatsApp", linkTarget: "_blank" },
      { title: "Project inquiries", description: "Tell us what you need, your main goal and how we can help." }
    ]
  }
};

export default function ContentPage({ slug }) {
  return <InnerPage {...pages[slug]} />;
}

export function getPageMeta(slug) {
  const page = pages[slug];
  return [
    { title: `${page.eyebrow} | VEXORA TECHNOLOGIES` },
    { name: "description", content: page.description }
  ];
}


