import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true, delay = 0, ...props }) => {
  const baseClasses = "glass rounded-xl p-6";
  const hoverClasses = hover ? "card-hover" : "";
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className={`${baseClasses} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;