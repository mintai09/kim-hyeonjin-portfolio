import { motion } from 'framer-motion';
import { FaGithub, FaEnvelope, FaPhone, FaHeart } from 'react-icons/fa';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants';

const Footer = () => {
  const getIcon = (iconName) => {
    const icons = {
      FaGithub: FaGithub,
      FaEnvelope: FaEnvelope,
      FaPhone: FaPhone,
    };
    const IconComponent = icons[iconName];
    return IconComponent ? <IconComponent /> : null;
  };

  return (
    <footer className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20" />
      </div>

      <div className="container relative py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-8"
        >
          {/* Name and Role */}
          <div className="space-y-2">
            <h3 className="text-2xl font-bold gradient-text">
              {PERSONAL_INFO.name}
            </h3>
            <p className="text-gray-400">
              {PERSONAL_INFO.role}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            {SOCIAL_LINKS.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.url}
                target={link.name === 'Email' || link.name === 'Phone' ? '_self' : '_blank'}
                rel={link.name === 'Email' || link.name === 'Phone' ? '' : 'noopener noreferrer'}
                className="glass rounded-full p-3 text-gray-400 hover:text-emerald-400 transition-colors duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {getIcon(link.icon)}
              </motion.a>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center justify-center gap-2 text-sm text-gray-500"
          >
            <span>© 2024 {PERSONAL_INFO.name}. All rights reserved.</span>
            <span className="flex items-center gap-1">
              Made with <FaHeart className="text-red-500 animate-pulse" size={12} /> and React
            </span>
          </motion.div>

          {/* Quote */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-gray-400 italic max-w-md mx-auto text-sm"
          >
            "새로운 것을 배우는 것을 기뻐하며, 더 나은 개발자가 되기 위해 끊임없이 노력합니다."
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;