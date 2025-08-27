import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { skillCategories } from '../../data/skills';
import TechStack from '../ui/TechStack';
import Card from '../ui/Card';

const Skills = () => {
  const { elementRef } = useIntersectionObserver();

  const skillHighlights = [
    {
      icon: "⚡",
      title: "Backend Development",
      description: "Java & Spring Boot를 활용한 견고한 백엔드 시스템 구축",
      skills: ["Java", "Spring Boot", "JPA", "Spring Security"]
    },
    {
      icon: "🗄️", 
      title: "Database Management",
      description: "효율적인 데이터베이스 설계 및 쿼리 최적화",
      skills: ["MySQL", "SQL", "Database Design", "Query Optimization"]
    },
    {
      icon: "☁️",
      title: "Cloud & DevOps",
      description: "AWS 기반 인프라 구축 및 CI/CD 파이프라인 운영",
      skills: ["AWS", "Docker", "Jenkins", "NginX"]
    },
    {
      icon: "🎨",
      title: "Frontend Skills", 
      description: "사용자 친화적인 웹 인터페이스 개발",
      skills: ["JavaScript", "Vue.js", "React", "HTML/CSS"]
    }
  ];

  return (
    <section id="skills" ref={elementRef} className="section-padding bg-gradient-to-b from-transparent to-slate-900/20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-400 mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            지속적인 학습을 통해 쌓아온 기술 역량과 전문성을 소개합니다.
          </p>
        </motion.div>

        {/* Skill Highlights */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skillHighlights.map((highlight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center h-full">
                <div className="text-4xl mb-4">{highlight.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  {highlight.title}
                </h3>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {highlight.description}
                </p>
                <div className="space-y-1">
                  {highlight.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="inline-block text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-full mr-1 mb-1"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Detailed Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <Card>
            <h3 className="text-2xl font-semibold text-white mb-8 text-center">
              전체 기술 스택 및 숙련도
            </h3>
            <TechStack skills={skillCategories} showLevel={true} />
          </Card>
        </motion.div>

        {/* Learning Journey */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-8 mb-16"
        >
          <Card>
            <h3 className="text-xl font-semibold text-white mb-6">
              현재 학습 중인 기술
            </h3>
            <div className="space-y-4">
              {[
                { name: "Kubernetes", status: "학습 중", progress: 30 },
                { name: "Redis", status: "실습 중", progress: 45 },
                { name: "GraphQL", status: "계획", progress: 10 },
                { name: "Microservices", status: "연구 중", progress: 25 }
              ].map((tech, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-medium">{tech.name}</span>
                    <span className="text-emerald-400 text-sm">{tech.status}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${tech.progress}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold text-white mb-6">
              기술 학습 철학
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-emerald-400 text-xl">🎯</span>
                <div>
                  <h4 className="text-white font-medium mb-1">깊이 있는 학습</h4>
                  <p className="text-gray-300 text-sm">
                    표면적인 지식이 아닌 원리를 이해하고 실무에 적용할 수 있는 깊이 있는 학습을 추구합니다.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-400 text-xl">🔄</span>
                <div>
                  <h4 className="text-white font-medium mb-1">지속적인 개선</h4>
                  <p className="text-gray-300 text-sm">
                    코드 리뷰와 리팩토링을 통해 더 나은 코드를 작성하기 위해 끊임없이 노력합니다.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">🤝</span>
                <div>
                  <h4 className="text-white font-medium mb-1">협업 중심</h4>
                  <p className="text-gray-300 text-sm">
                    팀과 함께 성장할 수 있는 기술을 우선시하며, 지식 공유를 통해 함께 발전합니다.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Skill Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="text-center">
            <h3 className="text-2xl font-semibold text-white mb-8">
              기술 통계
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: "Backend 기술", value: "7+", icon: "⚡" },
                { label: "Database", value: "2+", icon: "🗄️" },
                { label: "DevOps 도구", value: "8+", icon: "☁️" },
                { label: "협업 도구", value: "5+", icon: "🔧" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="space-y-3"
                >
                  <div className="text-3xl">{stat.icon}</div>
                  <div className="text-2xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;