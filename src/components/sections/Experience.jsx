import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { experiences } from '../../data/education';
import { certificates } from '../../data/certificates';
import Timeline from '../ui/Timeline';
import Card from '../ui/Card';

const Experience = () => {
  const { elementRef } = useIntersectionObserver();

  return (
    <section id="experience" ref={elementRef} className="section-padding bg-gradient-to-b from-transparent to-slate-900/20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Experience & <span className="gradient-text">Certificates</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-400 mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            실무 교육과 다양한 자격증을 통해 전문성을 인정받았습니다.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-white mb-8">주요 경험</h3>
            <Timeline items={experiences} />
          </motion.div>

          {/* Certificates Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-semibold text-white mb-8">자격증 & 인증</h3>
            
            <div className="space-y-4">
              {certificates.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card delay={index * 0.1}>
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex-shrink-0 flex items-center justify-center text-white font-bold text-xs text-center">
                        {cert.category}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-white mb-1">
                          {cert.name}
                        </h4>
                        <p className="text-emerald-400 text-sm mb-2">
                          {cert.issuer} · {cert.date}
                        </p>
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {cert.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Skills Summary */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <Card>
                <h4 className="text-lg font-semibold text-white mb-4">
                  인증된 역량 영역
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: "💻", title: "소프트웨어 개발", count: "1개" },
                    { icon: "🗄️", title: "데이터베이스", count: "1개" },
                    { icon: "🐧", title: "시스템 관리", count: "1개" },
                    { icon: "🌐", title: "ICT 전문성", count: "1개" },
                    { icon: "🗣️", title: "어학 능력", count: "1개" }
                  ].map((item, index) => (
                    <div key={index} className="text-center p-3 glass rounded-lg">
                      <div className="text-2xl mb-2">{item.icon}</div>
                      <div className="text-sm text-white font-medium mb-1">
                        {item.title}
                      </div>
                      <div className="text-xs text-emerald-400">
                        {item.count}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>

        {/* Key Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="text-center">
            <div className="max-w-4xl mx-auto">
              <div className="text-5xl mb-6">🏆</div>
              <h3 className="text-2xl font-semibold text-white mb-4">
                주요 성과
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="text-left">
                  <h4 className="text-lg font-medium text-yellow-400 mb-3">
                    🥇 새싹 해커톤 최우수상
                  </h4>
                  <p className="text-gray-300 leading-relaxed text-sm">
                    서울특별시와 Google이 주최한 해커톤에서 AI 기술을 활용한 
                    사회문제 해결 아이디어로 최우수상을 수상하며 기획력과 
                    기술 구현 능력을 인정받았습니다.
                  </p>
                </div>
                <div className="text-left">
                  <h4 className="text-lg font-medium text-blue-400 mb-3">
                    🎓 SSAFY 수료
                  </h4>
                  <p className="text-gray-300 leading-relaxed text-sm">
                    1년간의 집중적인 웹 풀스택 교육을 성공적으로 완료하며 
                    실무 중심의 개발 역량을 습득했습니다. 다수의 팀 프로젝트를 
                    통해 협업 능력도 함께 기를 수 있었습니다.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;