import { useRef } from "react";
import "./portfolio.scss"
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const items = [
    {
        id:1,
        title:"AI-Tutor System",
        img:"../public/Ai-tutor.png",
        desc:"A personalized learning platform that uses AI-driven recommendations to help students manage academic tasks, track progress, and improve their learning.",
        link:"https://ai-tutoring-system.netlify.app/"
    },
    {
      id:2,
      title:"Task Manager",
      img:"../public/task.png",
      desc:"A responsive task management application that allows users to create, organize, track, and complete tasks efficiently.",
      link: "https://github.com/Tessy215/Task"
  },
  {
    id:3,
    title:"Portfolio Website",
    img:"../public/portfolio.png",
    desc:"A responsive personal portfolio website showcasing my projects, skills, experience, and frontend development work.",
    link: "#"
},
{
  id:4,
  title:"Travel Landing",
  img:"../public/soulTravel.png",
  desc:"A modern and responsive landing page designed to showcase travel destinations, booking features, and user-focused UI design.",
  link: "https://github.com/Tessy215/landing-page"
},
];

const Single = ({item}) =>{

  const ref = useRef()

  const {scrollYProgress} = useScroll({
    target: ref, 
    // offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress,[0,1],[-100,100] )

  return <section >
    <div className="container">
      <div className="wrapper">
        <div className="imageContainer" ref={ref}>
         <img src={item.img} alt=""/>
        </div>
        <motion.div className="textContainer" style={{y}}>
          <h2 style={{y}}>{item.title}</h2>
          <p>{item.desc}</p>
          <a href={item.link}>
            <button >See Demo</button>
          </a>
        </motion.div>
      </div>
    </div>
  </section>;
  
}

export const Portfolio = () => {

  const ref = useRef();

  const {scrollYProgress} = useScroll({
    target: ref, 
    offset:["end end", "start start"],
  });

  const scaleX = useSpring(scrollYProgress,{
    stiffness:100,
    damping:30,
  });

  return (
    <div className="portfolio" ref={ref}>
      <div className="progress">
        <h1>Featued Work</h1>
        <motion.div style={{scaleX}} className="progressBar"></motion.div>
      </div>
      {items.map(item=>(
        <Single item={item} key= {item}/>
      ))}
    </div>
  )
}
