import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { education } from '../../data/education';
import Timeline from '../ui/Timeline';
import Card from '../ui/Card';

const Education = () => {
  const { elementRef } = useIntersectionObserver();

  const highlights = [
    {
      icon: "🎓",
      title: "학위 취득",
      description: "소프트웨어학과 학사 학위를 통해 컴퓨터 과학의 기초를 탄탄히 다졌습니다."
    },
    {
      icon: "🌐",
      title: "글로벌 역량",
      language: "영어과 출신으로 글로벌 소통 능력과 논리적 사고력을 함양했습니다."
    },
    {
      icon: "🔧",
      title: "실무 교육",
      description: "이론뿐만 아니라 실습 중심의 교육을 통해 실무 역량을 강화했습니다."
    }
  ];

  return (
    <section id="education" ref={elementRef} className="section-padding">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Education <span className="gradient-text">Background</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-400 mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            체계적인 교육과정을 통해 견고한 개발 기반을 구축했습니다.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Education Highlights */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-white mb-8">교육 특징</h3>
            
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card delay={index * 0.1}>
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">{item.icon}</div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">
                        {item.title}
                      </h4>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}

            {/* Key Skills Acquired */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card>
                <h4 className="text-lg font-semibold text-white mb-4">
                  습득한 핵심 역량
                </h4>
                <div className="space-y-2">
                  {[
                    "객체지향 프로그래밍",
                    "데이터구조 & 알고리즘", 
                    "데이터베이스 설계",
                    "소프트웨어 공학",
                    "웹 개발 기초",
                    "영어 의사소통"
                  ].map((skill, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                      <span className="text-gray-300 text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </motion.div>

          {/* Timeline */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold text-white mb-8">학력 사항</h3>
              <Timeline items={education} />
            </motion.div>
          </div>
        </div>

        {/* Education Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="text-center">
            <div className="max-w-4xl mx-auto">
              <div className="text-5xl mb-6">📚</div>
              <h3 className="text-2xl font-semibold text-white mb-4">
                학습에 대한 자세
              </h3>
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <div>
                  <h4 className="text-lg font-medium text-emerald-400 mb-3">
                    지속적인 학습
                  </h4>
                  <p className="text-gray-300 leading-relaxed">
                    빠르게 변화하는 기술 환경에 적응하기 위해 
                    꾸준히 새로운 지식을 습득하고 있습니다.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-medium text-blue-400 mb-3">
                    실무 중심 학습
                  </h4>
                  <p className="text-gray-300 leading-relaxed">
                    이론과 실무를 연결하여 실제 프로젝트에 
                    활용할 수 있는 역량 개발에 집중하고 있습니다.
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

export default Education;