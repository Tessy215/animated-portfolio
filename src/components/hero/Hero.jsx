import "./hero.scss"
import { motion } from "framer-motion";

const textVariants = {
    initial: {
      x: -500,
      opacity: 0,  
    },
    animate: {
        x: 0,
        opacity: 1,
        transition:{
            duration: 1,
            staggerChildren: 0.1,
        },
    },
    scrollButton: {
        opacity: 0,
        y: 10,
        transition: {
            duration:2,
            repeat:Infinity
        }
    },
};

const sliderVariants = {
    initial: {
      x: 0,  
    },
    animate: {
        x: "-220%",
        transition:{
            duration: 20,
            repeat: Infinity,
            repeatType:"mirror",
        },
    },
};

const Hero = () => {
    return (
      <div className="hero">
        <div className="wrapper">
          <motion.div
            className="textContainer"
            variants={textVariants}
            initial="initial"
            animate="animate"
          >
            <motion.h2 variants={textVariants}>Teslim Bello</motion.h2>
            <motion.h1 variants={textVariants}>Frontend Developer</motion.h1>
            <motion.p variants={textVariants}>
              I build responsive, accessible, and interactive web applications using React and
              modern frontend technologies.
            </motion.p>
            <motion.div
              variants={textVariants}
              className="buttons"
            >
              <motion.a variants={textVariants} href="#Portfolio">
                View Projects
              </motion.a>
              <motion.a variants={textVariants} href="#Contact">
                Contact Me
              </motion.a>
            </motion.div>
            <motion.img
              variants={textVariants}
              animate="scrollButton"
              src="/scroll.webp"
              alt=""
            />
          </motion.div>
        </div>
        <motion.div
          className="slidingTextContainer"
          variants={sliderVariants}
          initial="initial"
          animate="animate"
        >
          REACT • JAVASCRIPT • FRONTEND • UI/UX
        </motion.div>
        <div className="imgContainer">
          <img
            src="/teslim.webp"
            alt="Teslim Bello"
          />
        </div>
      </div>
    )
}

export default Hero;