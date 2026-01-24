'use client'

import { motion, MotionProps } from "motion/react"

interface DivAnimationProps extends MotionProps {
    className?: string;
};

export const DivAnimation = ({children, className, ...motionProps}: DivAnimationProps) => {
    return <motion.div className={className} {...motionProps}>{children}</motion.div>
}