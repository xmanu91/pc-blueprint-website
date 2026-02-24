'use client';

import { motion } from 'motion/react';
import { textAnimationChar, textAnimationRoot, textAnimationSpace, textAnimationWord } from '../styles/text-animation.css';

interface TextAnimationProps extends React.PropsWithChildren {
    className?: string;
    speed: number
};

export const TextAnimation = ({ children, className, speed }: TextAnimationProps) => {
  const text = typeof children === "string" ? children : "";
  const tokens = text.split(/(\s+)/);
  const rootClassName = [textAnimationRoot, className].filter(Boolean).join(" ");

  const child = {
    hidden: { opacity: 0, y: 15 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: index * speed },
    }),
  };

  let characterIndex = 0;

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{once: true }}
      className={rootClassName}
    >
      {tokens.map((token, tokenIndex) => {
        if (/^\s+$/.test(token)) {
          return (
            <span key={`space-${tokenIndex}`} className={textAnimationSpace}>
              {token}
            </span>
          );
        }

        return (
          <span
            key={`word-${tokenIndex}`}
            className={textAnimationWord}
          >
            {[...token].map((char, charIndex) => {
              const currentIndex = characterIndex++;
              return (
                <motion.span
                  key={`${tokenIndex}-${charIndex}`}
                  variants={child}
                  custom={currentIndex}
                  className={textAnimationChar}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </motion.span>
  );
};
