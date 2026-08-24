import { useRef } from "react";
import "./services.scss"
import { motion, useInView } from "framer-motion";


const variants= {
  initial:{
    x:-500,
    y:100,
    opacity:0
  },
  animate:{
    x:0,
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      staggerChildren: 0.1,
    },
  },
};

export const Services = () => {

  const ref = useRef()

  const IsInView = useInView(ref,{margin:"-100px"} )
  return (
    <motion.div 
    className="services" 
    variants={variants} 
    initial="initial" 
    /*animate="animate"*/ 
    // whileInView="animate"
    ref={ref}
    animate={"animate"}
    >
      <motion.div className="textContainer" variants={variants}>
        <p>
          I create responsive and interactive
          <br />website applications.
        </p>
        <hr />
      </motion.div>
      <motion.div className="titleContainer" variants={variants}>
        <div className="title">
          <img src="/people.webp" alt="" />
          <h1>
            <motion.b whileHover={{color:"orange"}}>Mordern</motion.b> Business.
          </h1>
        </div>
        <div className="title">
          <h1>
            <motion.b whileHover={{color:"orange"}}>Built With</motion.b> React.
          </h1>
          <button>MY SKILLS</button>
        </div>
      </motion.div>
      <motion.div className="listContainer" variants={variants}>
        <motion.div className="box" whileHover={{backgroundColor: "lightgray", color:"black"}}>
          <h2>React</h2>
            <p>
               Building modern and responsive user interfaces with reusable components.
            </p>
            <button>Frontend</button>
        </motion.div>
        <motion.div className="box" whileHover={{backgroundColor: "lightgray", color:"black"}}>
          <h2>JavaScript</h2>
            <p>
              Creating dynamic and interactive web applications with modern JavaScript.
            </p>
            <button>Programming</button>
        </motion.div>
        <motion.div className="box" whileHover={{backgroundColor: "lightgray", color:"black"}}>
          <h2>HTML & CSS</h2>
            <p>
              Developing accessible and responsive layouts for different screen sizes.
            </p>
            <button>Design</button>
        </motion.div>
        <motion.div className="box" whileHover={{backgroundColor: "lightgray", color:"black"}}>
          <h2>UI/UX</h2>
            <p>
              Designing clean and user-friendly digital experiences.
            </p>
            <button>Design</button>
        </motion.div> 
      </motion.div>
    </motion.div>
  );
};
