'use client';

import { delay } from 'motion';
import { motion } from 'motion/react';

interface TextAnimationProps extends React.PropsWithChildren {
    className?: string;
    speed: number
};

export const TextAnimation = ({ children, className, speed }: TextAnimationProps) => {
  const text = typeof children === "string" ? children : "";
  const characters = text.split("");

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: speed },
    },
  };

  const child = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{once: true }}
      className={className} // Permet de passer vos styles CSS
      style={{ display: "inline-block" }}
    >
      {characters.map((char, i) => (
        <motion.span 
          key={i} 
          variants={child}
          style={{ display: "inline-block", whiteSpace: "pre" }}
        >
          {char}
        </motion.span>
      ))}
    </motion.div>
  );
};