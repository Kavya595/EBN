import { motion } from 'framer-motion';

const variants = {
  up: { hidden: { opacity: 0, y: 46 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -46 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 46 }, show: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.92 }, show: { opacity: 1, scale: 1 } },
};

export default function Reveal({ children, direction = 'up', delay = 0, className = '', once = true, as = 'div' }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.2 }}
      variants={variants[direction]}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}
