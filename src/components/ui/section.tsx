"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionProps extends Omit<HTMLMotionProps<"section">, "ref"> {
  children: React.ReactNode;
  animate?: boolean;
  id?: string;
}

/**
 * Section component with consistent spacing and optional animation
 * @param animate - Enable entrance animation
 */
export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ children, className, animate = true, id, ...props }, ref) => {
    const animationProps = animate
      ? {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-100px" },
          transition: { duration: 0.6, ease: "easeOut" },
        }
      : {};

    return (
      <motion.section
        ref={ref}
        id={id}
        className={cn("section-padding", className)}
        {...animationProps}
        {...props}
      >
        {children}
      </motion.section>
    );
  }
);

Section.displayName = "Section";
