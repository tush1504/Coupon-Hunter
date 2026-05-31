export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] } },
};

export const staggerContainer = {
  visible: { transition: { staggerChildren: 0.05 } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } },
};

export const slideUp = {
  hidden: { y: '100%' },
  visible: { y: 0, transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } },
  exit: { y: '100%', transition: { duration: 0.25 } },
};