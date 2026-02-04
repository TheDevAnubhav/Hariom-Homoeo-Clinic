"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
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
    const Component = animate ? motion.section : "section";

    const animationProps = animate
      ? {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-100px" },
          transition: { duration: 0.6, ease: "easeOut" },
        }
      : {};

    return (
      <Component
        ref={ref}
        id={id}
        className={cn("section-padding", className)}
        {...animationProps}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Section.displayName = "Section";
