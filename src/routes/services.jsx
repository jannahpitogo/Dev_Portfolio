import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

// Local logos already used elsewhere on the site
import framerLogo from "../assets/icons/creative/framer.webp";
import canvaLogo from "../assets/icons/creative/canva.webp";
import figmaLogo from "../assets/icons/creative/figma.webp";
import photoshopLogo from "../assets/icons/creative/photoshop.webp";
import lightroomLogo from "../assets/icons/creative/lightroom.webp";
import premiereLogo from "../assets/icons/creative/premiere.webp";
import davinciLogo from "../assets/icons/creative/davinci.webp";
import capcutLogo from "../assets/icons/creative/capcut.png";
import blenderLogo from "../assets/icons/creative/blender.webp";
import githubLogo from "../assets/icons/tech/github.webp";
import jsLogo from "../assets/icons/tech/js.webp";
import pythonLogo from "../assets/icons/tech/python.webp";

// Official brand logos (Simple Icons)
import wordpressLogo from "../assets/icons/tools/wordpress.svg";
import wixLogo from "../assets/icons/tools/wix.svg";
import woocommerceLogo from "../assets/icons/tools/woocommerce.svg";
import shopifyLogo from "../assets/icons/tools/shopify.svg";
import webflowLogo from "../assets/icons/tools/webflow.svg";
import squarespaceLogo from "../assets/icons/tools/squarespace.svg";
import godaddyLogo from "../assets/icons/tools/godaddy.svg";
import cloudflareLogo from "../assets/icons/tools/cloudflare.svg";
import vercelLogo from "../assets/icons/tools/vercel.svg";
import namecheapLogo from "../assets/icons/tools/namecheap.svg";
import netlifyLogo from "../assets/icons/tools/netlify.svg";
import gmailLogo from "../assets/icons/tools/gmail.svg";
import googleSheetsLogo from "../assets/icons/tools/googlesheets.svg";
import calendlyLogo from "../assets/icons/tools/calendly.svg";
import makeLogo from "../assets/icons/tools/make.svg";
import zapierLogo from "../assets/icons/tools/zapier.svg";
import n8nLogo from "../assets/icons/tools/n8n.svg";
import googleWorkspaceLogo from "../assets/icons/tools/googleworkspace.svg";
import microsoftLogo from "../assets/icons/tools/microsoft.svg";
import notionLogo from "../assets/icons/tools/notion.svg";
import clickupLogo from "../assets/icons/tools/clickup.svg";
import metaBusinessLogo from "../assets/icons/tools/metabusiness.svg";
import claudeLogo from "../assets/icons/tools/claude.svg";
import chatgptLogo from "../assets/icons/tools/chatgpt.svg";
import editsLogo from "../assets/icons/tools/edits.jpg";

export const Route = createFileRoute("/services")({
  component: Services,
});

const BOOKING_URL = "https://calendly.com/pitogojannah/discoverycall";

const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const chip = (logo, name) => ({ logo, name });

const services = [
  {
    id: "website",
    title: "Website Creation & Management",
    category: "dev",
    description:
      "Whether you need a simple online presence or a fully custom site, I build it on the platform that fits your goals and budget. You can choose a ready-made platform like WordPress or Wix, or go fully custom-coded with its own admin panel, hosted on your own domain. Every package comes with the technical setup done for you, so your site launches ready to be found.",
    columns: [
      {
        label: "How I can build it",
        items: [
          { strong: "Platform builds", text: "on WordPress, Wix, Webflow, Shopify, WooCommerce and more, when you want to edit things yourself" },
          { strong: "Custom-coded sites", text: "written from scratch, with your own admin panel to manage content" },
          { strong: "Hosted on your own domain", text: "using the hosting you already have or one I help you choose" },
          { strong: "Ongoing management", text: "with updates, fixes and content changes on a monthly plan" },
        ],
      },
      {
        label: "Usually included",
        items: [
          "Domain setup and DNS configuration",
          "SSL certificate setup (HTTPS)",
          "Basic SEO: titles, meta tags, sitemap, Search Console",
          "Mobile-responsive and speed-optimized pages",
          "Contact forms and email notifications",
          "Google Analytics setup",
          "Backups and security basics",
          "Handover walkthrough so you can manage it yourself",
        ],
      },
    ],
    chipGroups: [
      {
        label: "Platforms you can choose",
        chips: [
          chip(wordpressLogo, "WordPress"),
          chip(wixLogo, "Wix"),
          chip(woocommerceLogo, "WooCommerce"),
          chip(shopifyLogo, "Shopify"),
          chip(webflowLogo, "Webflow"),
          chip(squarespaceLogo, "Squarespace"),
        ],
      },
      {
        label: "Domains, hosting & deployment",
        chips: [
          chip(godaddyLogo, "GoDaddy"),
          chip(cloudflareLogo, "Cloudflare"),
          chip(vercelLogo, "Vercel"),
          chip(githubLogo, "GitHub Pages"),
          chip(namecheapLogo, "Namecheap"),
          chip(netlifyLogo, "Netlify"),
        ],
      },
    ],
    note: "Don't see your tool? Just ask, I'm happy to work with what you already use.",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
      </svg>
    ),
  },
  {
    id: "administrative",
    title: "Administrative",
    category: "creative",
    description:
      "Reliable remote support so you can focus on the work that matters most. I take care of the day-to-day tasks that keep your business running: inboxes, calendars, documents and follow-ups. Everything is organized in the tools you already use, so nothing gets lost and you always know where things stand.",
    columns: [
      {
        label: "How I can help",
        items: [
          { strong: "Inbox and calendar", text: "sorting, replying, scheduling and keeping your week organized" },
          { strong: "Data and documents", text: "data entry, spreadsheets, reports and tidy shared folders" },
          { strong: "Client follow-ups", text: "reminders, confirmations and keeping conversations moving" },
          { strong: "Ongoing support", text: "a set number of hours each week or month, flexible as you grow" },
        ],
      },
      {
        label: "Usually included",
        items: [
          "Email filtering, labels and templates",
          "Appointment booking and calendar management",
          "Spreadsheet cleanup and data entry",
          "Document formatting and file organization",
          "Customer follow-ups and reminders",
          "Simple weekly summary of what was done",
        ],
      },
    ],
    chipGroups: [
      {
        label: "Tools I work with",
        chips: [
          chip(googleWorkspaceLogo, "Google Workspace"),
          chip(microsoftLogo, "Microsoft Services & Application"),
          chip(notionLogo, "Notion"),
          chip(calendlyLogo, "Calendly"),
          chip(clickupLogo, "ClickUp"),
          chip(metaBusinessLogo, "Meta Business Suite"),
          chip(claudeLogo, "Claude"),
          chip(chatgptLogo, "ChatGPT"),
        ],
      },
    ],
    note: "Don't see your tool or servies that you want? Just ask, I'd be happy to provide what you need",
    icon: (
      <svg {...iconProps}>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: "creative",
    title: "Creative",
    category: "creative",
    description:
      "Visuals and content that make your brand look polished and consistent. From a first logo to a full set of social media templates, I create designs that fit your style and are easy for you to reuse. I also handle photo editing, video and simple 3D work when your project needs it.",
    columns: [
      {
        label: "What I can create",
        items: [
          { strong: "Brand basics", text: "logos, colours and fonts that work well together" },
          { strong: "Social media content", text: "posts, stories and reusable templates" },
          { strong: "Marketing materials", text: "presentations, flyers and printables" },
          { strong: "Video and 3D", text: "short edits, reels and simple 3D models and animations" },
        ],
      },
      {
        label: "Usually included",
        items: [
          "A short brief so I understand your brand",
          "Revision rounds on each design",
          "Files ready for web, social and print",
          "Editable templates when you want to update things yourself",
          "Photo editing and colour correction",
        ],
      },
    ],
    chipGroups: [
      {
        label: "Tools I use",
        chips: [
          chip(canvaLogo, "Canva"),
          chip(figmaLogo, "Figma"),
          chip(photoshopLogo, "Photoshop"),
          chip(lightroomLogo, "Lightroom"),
          chip(premiereLogo, "Premiere Pro"),
          chip(davinciLogo, "DaVinci Resolve"),
          chip(capcutLogo, "CapCut"),
          chip(editsLogo, "Edits"),
          chip(blenderLogo, "Blender"),
        ],
      },
    ],
    note: "Have a design tool you prefer? Just ask, I'm happy to work with what you already use.",
    icon: (
      <svg {...iconProps}>
        <path d="M15.7 4.3 19.7 8.3" />
        <path d="M14 6 6 8l-3 13 13-3 2-8" />
        <circle cx="11" cy="13" r="2" />
        <path d="m3 21 6.6-6.6" />
      </svg>
    ),
  },
  {
    id: "automation",
    title: "Workflow automations",
    category: "dev",
    description:
      "Connect your tools and remove repetitive tasks so things simply work better. I map out how your work flows today, then automate the steps that eat up your time, like copying data between apps, sending reminders or building reports. You get a setup that runs on its own and is documented so you know how it works.",
    columns: [
      {
        label: "How I can automate it",
        items: [
          { strong: "No-code automations", text: "with Make.com, Zapier or n8n connecting the apps you already use" },
          { strong: "Forms and bookings", text: "that capture leads and send them where they need to go" },
          { strong: "Custom scripts", text: "in JavaScript or Python when a ready-made tool is not enough" },
          { strong: "Ongoing maintenance", text: "monitoring and fixes when an app changes or a step breaks" },
        ],
      },
      {
        label: "Usually included",
        items: [
          "A review of your current process",
          "App integrations and automatic notifications",
          "Automated reports in Google Sheets",
          "Error alerts so nothing fails silently",
          "Testing with real examples before launch",
          "Simple documentation of how it all works",
        ],
      },
    ],
    chipGroups: [
      {
        label: "Tools I work with",
        chips: [
          chip(makeLogo, "Make.com"),
          chip(zapierLogo, "Zapier"),
          chip(n8nLogo, "n8n"),
          chip(googleSheetsLogo, "Google Sheets"),
          chip(gmailLogo, "Gmail"),
          chip(jsLogo, "JavaScript"),
          chip(pythonLogo, "Python"),
        ],
      },
    ],
    note: "Don't see your tool? Just ask, I'm happy to work with what you already use.",
    icon: (
      <svg {...iconProps}>
        <circle cx="6" cy="6" r="3" />
        <circle cx="18" cy="18" r="3" />
        <path d="M8.5 7.5 15.5 16.5" />
        <path d="M6 9v3a3 3 0 0 0 3 3h3" />
      </svg>
    ),
  },
];

const SERVICE_NAV = [
  { id: "website", label: "Website" },
  { id: "creative", label: "Creatives" },
  { id: "administrative", label: "Administrative" },
  { id: "automation", label: "Automation" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`back-to-top ${visible ? "back-to-top--visible" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      <svg {...iconProps} width={18} height={18} aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
      Back to top
    </button>
  );
}

function Services() {
  return (
    <main className="services">
      <Link className="services-back" to="/">
        <span aria-hidden="true">&larr;</span> Back to home
      </Link>

      <motion.header
        className="services-header"
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.p className="services-eyebrow" variants={fadeUp}>SERVICES</motion.p>
        <motion.h1 className="services-title" variants={fadeUp}>
          What I can build &amp; automate for you
        </motion.h1>
        <motion.p className="services-intro" variants={fadeUp}>
          From websites to workflows, I help you save time and look great online.
          Pick a service below or book a call and we will find the right fit together.
        </motion.p>
      </motion.header>

      <nav className="services-nav" aria-label="Service categories">
        {SERVICE_NAV.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="services-nav__link nav-book-btn">
            {item.label}
          </a>
        ))}
      </nav>

      <motion.div
        className="services-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
      >
        {services.map((service) => (
          <motion.article
            key={service.title}
            id={service.id}
            className="service-card"
            variants={fadeUp}
          >
            <div className="service-card__head">
              <div className="service-card__icon">{service.icon}</div>
              <h2 className="service-card__title">{service.title}</h2>
            </div>
            <p className="service-card__description">{service.description}</p>

            <div className="service-card__columns">
              {service.columns.map((column) => (
                <div key={column.label}>
                  <h3 className="service-card__label">{column.label}</h3>
                  <ul className="service-card__list">
                    {column.items.map((item) =>
                      typeof item === "string" ? (
                        <li key={item}>{item}</li>
                      ) : (
                        <li key={item.strong}>
                          <strong>{item.strong}</strong> {item.text}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              ))}
            </div>

            <div className="service-card__chips">
              {service.chipGroups.map((group) => (
                <div key={group.label} className="service-card__chip-group">
                  <h3 className="service-card__label">{group.label}</h3>
                  <ul className="service-chip-list">
                    {group.chips.map((c) => (
                      <li key={c.name} className="service-chip">
                        <span className="service-chip__badge" aria-hidden="true">
                          <img src={c.logo} alt="" loading="lazy" decoding="async" />
                        </span>
                        {c.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="service-card__note">{service.note}</p>
            </div>
          </motion.article>
        ))}
      </motion.div>

      <motion.section
        className="services-cta"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        <h2>Not sure which service you need?</h2>
        <p>
          Book a free chat and tell me about your project. I will point you to the
          best next step.
        </p>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="services-cta__btn"
        >
          Book an appointment
        </a>
      </motion.section>

      <BackToTop />
    </main>
  );
}
