'use client';

import { motion } from 'motion/react';

interface TextAniamationProps extends React.PropsWithChildren {
    className?: string;
};

export const TextAniamation = ({ children, className }: TextAniamationProps) => {
  const text = typeof children === "string" ? children : "";
  const characters = text.split("");

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.02 },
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
      animate="visible"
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