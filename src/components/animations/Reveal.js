import { jsx as _jsx } from "react/jsx-runtime";
import { motion } from "motion/react";
export function Reveal({ children, delay = 0, y = 16, className, }) {
    return (_jsx(motion.div, { className: className, initial: { opacity: 0, y }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }, children: children }));
}
