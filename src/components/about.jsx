import jannah from "../assets/jannah.webp";
import { motion } from "motion/react";

export default function About({activeCategory}) {
  return (

    <section id="about">
      
      <div className="about-heading">
        <h2 className="about-text">About Me</h2>
      </div>

      {activeCategory === "dev" ? (
      <div className="about">

       <div className="about-img-wrap">
        <motion.img
        className="about-img filter"
        src={jannah}
        alt="Jannah Pitogo"
        width="800"
        height="1000"
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }} />
       </div>

        <motion.span
        key={activeCategory}
        className="about-content"
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
          delay: 0.15,
        }}>

        <p>
          Hi! I'm Jannah, a Junior Full-Stack Web Developer & Automation Specialist based in Barcelona.
        </p>

        <p>
         My background has always been a mix of creativity and technology, with 2+ years of combined 
         experience across creative and web development. I partially studied Entertainment and Multimedia 
         Computing with a focus on Game Development in the Philippines, where I worked with Unity and C# projects.
        </p>

        <p>
          I've since worked across different creative fields and digital roles, including virtual assistance, 
          real estate support, designing, video editing, and social media management. Alongside this, 
          I spent the last few years exploring web development through personal and freelance projects, 
          gradually becoming more interested in building the things behind the designs.
        </p>

        <p>
          That path eventually brought me to Barcelona, where I completed a 9-month web development 
          bootcamp at Migracode Barcelona and worked on full-stack projects with a great team.
        </p>

        <p>
          Having spent years in admin and support roles, I know how much time repetitive tasks 
          can take up. That's why I also build workflow automations with tools like Make, Zapier, N8n. 
          connecting apps such as Messenger, Tally, Gmail, ClickSend, and Google Sheets etc.
        </p>
        
        <p>
          Let's work together! 
          
          Need something automated? I can build workflows that handle your bookings, forms, and customer messages for you.
          Hiring a junior developer? I'm a full-stack developer who works well in a team and is ready to grow with yours.
          Need a creative professional? I can help with design, video editing, and social media, with the technical skills to bring ideas to life.
        </p>

        <p>Or need a little bit of everything? That's my specialty. I bring creativity, code, and automation 
          together, so you get one person who can design it, build it, and make it run on its own. If you're interested, hit me up and 
          let's talk about what we can do together.</p>
      </motion.span>
      </div>
      ) : (
    <div className="about">

      <div className="about-img-wrap">
        <motion.img
          className="about-img filter"
          src={jannah}
          alt="Jannah Pitogo"
          width="800"
          height="1000"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
        />
      </div>

      <motion.span
        className="about-content"
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
          delay: 0.15,
        }}>

        <p>
          Hi! I'm Jannah, a Multimedia Designer based in Barcelona.
        </p>

        <p>
         My background sits at the intersection of creativity and technology, with experience 
         across graphic design, video editing, digital content, and interactive media. 
         I partially studied Entertainment and Multimedia Computing, where I worked and 
         explored different aspects of digital and interactive design.
        </p>

        <p>
         Since then, I’ve worked across different creative and digital roles, including graphic 
         design, video editing, social media management, real estate support, and virtual assistance. 
         These experiences helped me develop a versatile approach to creating visual content, 
         while also teaching me how to design with purpose and adapt to different audiences and projects.
        </p>

        <p>
          I later expanded my skills into web development, which gave me a deeper understanding 
          of how design and technology can work together. Today, I've been combining creative
          and technology in my campaigns depending on the businesses I'm helping.
        </p>
        
      </motion.span>
      </div>
      )}
      </section>
)};