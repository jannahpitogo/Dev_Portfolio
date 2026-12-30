import { motion } from "motion/react";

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
  "Google Workspace",
  "Microsoft Excel",
  "Notion",
  "ClickUp",
  "Calendly",
  "YouCanBook.Me",
  "Meta Business Suite",
  "Zapier",
  "Make",
];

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

        <div className="experience-tools" role="group" aria-label="Administrative tools">
          {tools.map((tool) => <span key={tool}>{tool}</span>)}
        </div>
      </motion.div>
    </section>
  );
}
