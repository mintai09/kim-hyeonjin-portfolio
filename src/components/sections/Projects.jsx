import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaUsers, FaClock, FaCode } from 'react-icons/fa';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { projects } from '../../data/projects';
import Card from '../ui/Card';
import Button from '../ui/Button';

const Projects = () => {
  const { elementRef } = useIntersectionObserver();
  const [selectedProject, setSelectedProject] = useState(null);

  const getTechColor = (tech) => {
    const colors = {
      'Java': 'bg-orange-500',
      'Spring Boot': 'bg-green-500',
      'JavaScript': 'bg-yellow-500',
      'Vue.js': 'bg-green-400',
      'React': 'bg-blue-500',
      'MySQL': 'bg-blue-600',
      'AWS': 'bg-orange-600',
      'Docker': 'bg-blue-400',
      'Python': 'bg-blue-700'
    };
    return colors[tech] || 'bg-gray-500';
  };

  return (
    <section id="projects" ref={elementRef} className="section-padding">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-400 mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            팀워크와 기술력을 바탕으로 완성한 주요 프로젝트들입니다.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card 
                className="h-full group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                {/* Project Image */}
                <div className="relative mb-6 overflow-hidden rounded-lg">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-medium">자세히 보기</span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-blue-400 text-sm font-medium">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Project Meta */}
                  <div className="space-y-2 text-xs text-gray-400">
                    <div className="flex items-center gap-2">
                      <FaClock className="text-emerald-400" />
                      <span>{project.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaUsers className="text-blue-400" />
                      <span>{project.teamSize}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaCode className="text-purple-400" />
                      <span>{project.role}</span>
                    </div>
                  </div>

                  {/* Tech Stack Preview */}
                  <div className="flex flex-wrap gap-2">
                    {Object.values(project.techStack).flat().slice(0, 4).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className={`px-2 py-1 rounded text-xs font-medium text-white ${getTechColor(tech)}`}
                      >
                        {tech}
                      </span>
                    ))}
                    {Object.values(project.techStack).flat().length > 4 && (
                      <span className="px-2 py-1 rounded text-xs font-medium bg-gray-600 text-white">
                        +{Object.values(project.techStack).flat().length - 4}
                      </span>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-4 border-t border-gray-700">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(project.github, '_blank');
                      }}
                      className="flex-1"
                    >
                      <FaGithub />
                      GitHub
                    </Button>
                    {project.demo && (
                      <Button
                        variant="accent"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(project.demo, '_blank');
                        }}
                        className="flex-1"
                      >
                        <FaExternalLinkAlt />
                        Demo
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="bg-slate-800 rounded-xl p-6 max-w-4xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {selectedProject.title}
                  </h3>
                  <p className="text-blue-400 font-medium">
                    {selectedProject.subtitle}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full rounded-lg mb-6"
                  />

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">프로젝트 정보</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-3">
                          <FaClock className="text-emerald-400" />
                          <span className="text-gray-300">{selectedProject.period}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <FaUsers className="text-blue-400" />
                          <span className="text-gray-300">{selectedProject.teamSize}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <FaCode className="text-purple-400" />
                          <span className="text-gray-300">{selectedProject.role}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        variant="primary"
                        onClick={() => window.open(selectedProject.github, '_blank')}
                      >
                        <FaGithub />
                        GitHub 보기
                      </Button>
                      {selectedProject.demo && (
                        <Button
                          variant="accent"
                          onClick={() => window.open(selectedProject.demo, '_blank')}
                        >
                          <FaExternalLinkAlt />
                          Demo 보기
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">프로젝트 설명</h4>
                    <p className="text-gray-300 leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">주요 기능</h4>
                    <ul className="space-y-2">
                      {selectedProject.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-300">
                          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">기술 스택</h4>
                    <div className="space-y-3">
                      {Object.entries(selectedProject.techStack).map(([category, techs]) => (
                        <div key={category}>
                          <h5 className="text-emerald-400 text-sm font-medium mb-2 capitalize">
                            {category}
                          </h5>
                          <div className="flex flex-wrap gap-2">
                            {techs.map((tech, index) => (
                              <span
                                key={index}
                                className={`px-2 py-1 rounded text-xs font-medium text-white ${getTechColor(tech)}`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Card>
            <div className="max-w-3xl mx-auto">
              <div className="text-5xl mb-6">🚀</div>
              <h3 className="text-2xl font-semibold text-white mb-4">
                더 많은 프로젝트를 기대해주세요!
              </h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                현재 새로운 프로젝트를 준비 중이며, 더 나은 기술과 아이디어로 
                의미 있는 서비스를 만들어가고 있습니다.
              </p>
              <Button
                variant="primary"
                size="lg"
                onClick={() => window.open('https://github.com/kim-hyeonjin', '_blank')}
              >
                <FaGithub />
                GitHub에서 더 보기
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;