import React from "react";
import "./about.scss";
import { motion } from "framer-motion";

const placeholderSections = [
  {
    title: "About",
    body: "[Write a concise introduction that explains your frontend focus, the problems you enjoy solving, and what makes your approach distinctive.]",
  },
  {
    title: "Experience",
    body: "[Add your most recent role, company, dates, and one or two measurable contributions.]",
  },
  {
    title: "Education & Certifications",
    body: "[Add your qualification, institution, graduation date, and relevant certifications.]",
  },
];

export const About = () => (
  <div className="about">
    <div className="about__intro">
      <p className="eyebrow">GET TO KNOW ME</p>
      <h1>Building thoughtful interfaces for the web.</h1>
      <p>[This is a placeholder for your professional summary.]</p>
    </div>
    <div className="about__grid">
      {placeholderSections.map((section, index) => (
        <motion.article
          className="about__card"
          key={section.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ delay: index * 0.08, duration: 0.45 }}
        >
          <h2>{section.title}</h2>
          <p>{section.body}</p>
        </motion.article>
      ))}
    </div>
  </div>
);
