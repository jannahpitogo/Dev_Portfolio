import { motion } from "motion/react";
import microsoftIcon from "../assets/icons/tools/microsoft.svg";
import googleWorkspaceIcon from "../assets/icons/tools/googleworkspace.svg";
import slackIcon from "../assets/icons/tools/slack.svg";
import metaBusinessIcon from "../assets/icons/tools/metabusiness.svg";
import zoomIcon from "../assets/icons/tools/zoom.svg";
import googleMeetIcon from "../assets/icons/tools/googlemeet.svg";
import notionIcon from "../assets/icons/tools/notion.svg";
import clickupIcon from "../assets/icons/tools/clickup.svg";
import adobeIcon from "../assets/icons/tools/adobecc.svg";

const skills = [
  {
    title: "Calendar & Scheduling",
    description: "Booking appointments, managing calendars, and sending confirmations and reminders so every day runs on time.",
  },
  {
    title: "Inbox Management",
    description: "Sorting, labeling, and replying to emails, with templates that keep responses quick and consistent.",
  },
  {
    title: "Client Communication",
    description: "Answering inquiries, following up, and keeping conversations moving in a friendly, professional way.",
  },
  {
    title: "Data & Spreadsheets",
    description: "Accurate data entry, spreadsheet cleanup, and simple reports that are easy to read and act on.",
  },
  {
    title: "Documents & Files",
    description: "Formatting documents and organizing shared folders so everyone can find what they need.",
  },
  {
    title: "Workflow Automation",
    description: "Connecting everyday apps to handle repetitive admin tasks like bookings, forms, and customer messages.",
  },
];

const tools = [
  { icon: microsoftIcon, label: "Microsoft Workspace" },
  { icon: googleWorkspaceIcon, label: "Google Workspace" },
  { icon: slackIcon, label: "Slack" },
  { icon: metaBusinessIcon, label: "Meta Business Suite" },
  { icon: zoomIcon, label: "Zoom" },
  { icon: googleMeetIcon, label: "Google Meet" },
  { icon: notionIcon, label: "Notion" },
  { icon: clickupIcon, label: "ClickUp" },
  { icon: adobeIcon, label: "Adobe CC" },
];

// Four copies, moved by half the track, so the loop restarts without a visible jump
const trackCopies = [0, 1, 2, 3];

const reveal = {
  initial: { opacity: 0, y: 80 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease: "easeOut", delay: 0.15 },
};

export default function AdminSkills({ activeCategory }) {
  if (activeCategory !== "creative") return null;

  return (
    <section className="experiences admin-skills" id="skills" aria-labelledby="admin-skills-title">
      <motion.div className="experiences-heading" {...reveal}>
        <p className="experiences-eyebrow">ADMINISTRATIVE SKILLS</p>
        <h2 id="admin-skills-title">What I Can <span>Do</span></h2>
        <p className="experiences-intro">
          Dependable support for the day-to-day work that keeps you and your business organized.
        </p>
        <span className="experiences-rule" aria-hidden="true" />
      </motion.div>

      <motion.div {...reveal}>
        <ul className="admin-skills__grid">
          {skills.map((skill) => (
            <li className="admin-skills__card" key={skill.title}>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
            </li>
          ))}
        </ul>
      </motion.div>

      <div className="admin-tools">
        <motion.div
          className="admin-tools__track"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          {trackCopies.map((copy) => (
            <ul className="admin-tools__set" key={copy} aria-label="Administrative tools" aria-hidden={copy > 0}>
              {tools.map((tool) => (
                <li className="admin-tools__item" key={tool.label}>
                  <img src={tool.icon} alt="" width="50" height="50" decoding="async" />
                  <span>{tool.label}</span>
                </li>
              ))}
            </ul>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
