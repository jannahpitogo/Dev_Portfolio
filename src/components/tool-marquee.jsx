import { motion } from "motion/react";

// Four copies, moved by half the track, so the loop restarts without a visible jump
const trackCopies = [0, 1, 2, 3];
const SECONDS_PER_TOOL = 6.5;

// tools: [{ icon, label }]. Set tiles for bare logos that need a white background.
export default function ToolMarquee({ tools, label, tiles = false }) {
  return (
    <div className={`tool-marquee ${tiles ? "tool-marquee--tiles" : ""}`}>
      <motion.div
        className="tool-marquee__track"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: tools.length * SECONDS_PER_TOOL, repeat: Infinity, ease: "linear" }}
      >
        {trackCopies.map((copy) => (
          <ul className="tool-marquee__set" key={copy} aria-label={label} aria-hidden={copy > 0}>
            {tools.map((tool) => (
              <li className="tool-marquee__item" key={tool.label}>
                <img src={tool.icon} alt="" width="50" height="50" decoding="async" />
                <span>{tool.label}</span>
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}
