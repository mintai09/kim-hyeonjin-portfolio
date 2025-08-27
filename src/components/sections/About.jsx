import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { PERSONAL_INFO } from '../../utils/constants';
import { coreSkills } from '../../data/skills';
import { CoreSkills } from '../ui/TechStack';
import Card from '../ui/Card';

const About = () => {
  const { elementRef } = useIntersectionObserver();

  const stats = [
    { label: "완료 프로젝트", value: "3+", icon: "🚀" },
    { label: "사용 기술", value: "15+", icon: "⚡" },
    { label: "팀 협업 경험", value: "17명", icon: "👥" },
    { label: "교육 수료", value: "1년", icon: "📚" }
  ];

  return (
    <section id="about" ref={elementRef} className="section-padding bg-gradient-to-b from-transparent to-slate-900/20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-400 mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            끊임없이 학습하며 성장하는 백엔드 개발자로서, 견고한 시스템 구축에 열정을 가지고 있습니다.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Personal Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Card>
              <h3 className="text-2xl font-semibold text-white mb-6">개발자 소개</h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  안녕하세요! 저는 <strong className="text-emerald-400">Java/Spring Boot</strong>를 
                  기반으로 한 백엔드 개발에 특화된 신입 개발자입니다.
                </p>
                <p>
                  <strong className="text-blue-400">삼성 청년 SW 아카데미(SSAFY)</strong>에서 
                  1년간의 집중적인 교육을 통해 실무 중심의 개발 역량을 쌓았으며, 
                  다양한 팀 프로젝트를 통해 협업의 중요성을 체득했습니다.
                </p>
                <p>
                  제한된 리소스 환경에서도 최적의 솔루션을 찾아내는 것을 즐기며, 
                  <strong className="text-purple-400">새로운 기술을 배우는 것</strong>에 
                  항상 열려있습니다.
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-700">
                <h4 className="text-lg font-medium text-white mb-4">연락처 정보</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-emerald-400">📧</span>
                    <span className="text-gray-300">{PERSONAL_INFO.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-emerald-400">📱</span>
                    <span className="text-gray-300">{PERSONAL_INFO.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-emerald-400">📍</span>
                    <span className="text-gray-300">{PERSONAL_INFO.location}</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Stats & Skills */}
          <div className="space-y-8">
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card>
                <h3 className="text-2xl font-semibold text-white mb-6">성과 지표</h3>
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="text-center p-4 glass rounded-lg"
                    >
                      <div className="text-2xl mb-2">{stat.icon}</div>
                      <div className="text-2xl font-bold gradient-text mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-400">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Core Skills */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card>
                <h3 className="text-2xl font-semibold text-white mb-6">핵심 기술스택</h3>
                <CoreSkills skills={coreSkills} />
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="text-center">
            <div className="max-w-3xl mx-auto">
              <div className="text-6xl mb-6">💡</div>
              <h3 className="text-2xl font-semibold text-white mb-4">개발 철학</h3>
              <p className="text-lg text-gray-300 leading-relaxed">
                "코드는 사람이 읽기 위해 존재하며, 컴퓨터가 실행할 수 있도록 작성하는 것은 부차적인 일이다." 
                <br />
                깨끗하고 유지보수 가능한 코드를 작성하여 팀과 함께 성장하는 개발자가 되겠습니다.
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default About;