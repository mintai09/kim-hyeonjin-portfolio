import { motion } from 'framer-motion';
import { FaDownload, FaEnvelope, FaGithub } from 'react-icons/fa';
import { useTypingEffect } from '../../hooks/useIntersectionObserver';
import { PERSONAL_INFO, TYPING_TEXTS } from '../../utils/constants';
import Button from '../ui/Button';

const Hero = () => {
  const typingText = useTypingEffect(TYPING_TEXTS, 100, 50, 2000);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-emerald-500/20" />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left space-y-8"
          >
            {/* Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-2"
            >
              <p className="text-emerald-400 font-medium">안녕하세요! 👋</p>
              <h1 className="text-4xl lg:text-6xl font-bold text-white">
                저는 <span className="gradient-text">{PERSONAL_INFO.name}</span>입니다
              </h1>
            </motion.div>

            {/* Typing Animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="h-12 flex items-center justify-center lg:justify-start"
            >
              <h2 className="text-xl lg:text-2xl text-gray-300 font-mono">
                {typingText}
                <span className="animate-pulse text-emerald-400">|</span>
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-lg text-gray-400 max-w-2xl leading-relaxed"
            >
              {PERSONAL_INFO.introduction}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button
                variant="primary"
                size="lg"
                onClick={() => window.open('#', '_blank')}
              >
                <FaDownload />
                이력서 다운로드
              </Button>
              
              <Button
                variant="secondary"
                size="lg"
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              >
                <FaEnvelope />
                연락하기
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={() => window.open(PERSONAL_INFO.github, '_blank')}
              >
                <FaGithub />
                GitHub
              </Button>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-1 max-w-lg"
          >
            <div className="relative">
              {/* Profile Image Container */}
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative z-10"
              >
                <div className="w-80 h-80 mx-auto rounded-full overflow-hidden glass border-4 border-emerald-400/20 shadow-2xl">
                  <img
                    src="https://via.placeholder.com/400x400/3B82F6/FFFFFF?text=김현진"
                    alt="김현진 프로필"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>

              {/* Decorative Elements */}
              <div className="absolute inset-0">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-4 -right-4 w-24 h-24 border-2 border-dashed border-blue-400/30 rounded-full"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-4 -left-4 w-16 h-16 border-2 border-dashed border-purple-400/30 rounded-full"
                />
              </div>

              {/* Floating Tech Icons */}
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -left-8 top-16 glass rounded-lg p-3 text-2xl"
              >
                ☕
              </motion.div>
              
              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, -5, 5, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute -right-8 top-32 glass rounded-lg p-3 text-2xl"
              >
                🍃
              </motion.div>

              <motion.div
                animate={{ 
                  y: [0, -12, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
                className="absolute -left-4 bottom-16 glass rounded-lg p-3 text-2xl"
              >
                🗄️
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center"
          >
            <div className="w-1 h-3 bg-emerald-400 rounded-full mt-2" />
          </motion.div>
          <p className="text-sm text-gray-400 mt-2">아래로 스크롤</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;