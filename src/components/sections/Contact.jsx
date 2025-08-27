import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaPaperPlane } from 'react-icons/fa';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants';
import Card from '../ui/Card';
import Button from '../ui/Button';

const Contact = () => {
  const { elementRef } = useIntersectionObserver();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // 실제 구현에서는 이메일 서비스 연동
    const mailtoLink = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `이름: ${formData.name}\n이메일: ${formData.email}\n\n메시지:\n${formData.message}`
    )}`;
    
    window.location.href = mailtoLink;
    
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  const contactMethods = [
    {
      icon: FaEnvelope,
      title: "이메일",
      value: PERSONAL_INFO.email,
      action: `mailto:${PERSONAL_INFO.email}`,
      description: "프로젝트 제안이나 협업 문의를 환영합니다."
    },
    {
      icon: FaPhone,
      title: "전화",
      value: PERSONAL_INFO.phone,
      action: `tel:${PERSONAL_INFO.phone.replace(/-/g, '')}`,
      description: "직접 통화를 원하시면 언제든 연락주세요."
    },
    {
      icon: FaGithub,
      title: "GitHub",
      value: "kim-hyeonjin",
      action: PERSONAL_INFO.github,
      description: "코드와 프로젝트를 확인해보실 수 있습니다."
    },
    {
      icon: FaMapMarkerAlt,
      title: "위치",
      value: PERSONAL_INFO.location,
      action: null,
      description: "서울 지역에서 근무 가능합니다."
    }
  ];

  return (
    <section id="contact" ref={elementRef} className="section-padding">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-400 mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            새로운 기회와 협업 제안을 기다리고 있습니다. 언제든 연락해주세요!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">
                연락처 정보
              </h3>
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card 
                      className={`${method.action ? 'cursor-pointer' : ''}`}
                      onClick={method.action ? () => window.open(method.action, '_blank') : undefined}
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg text-white">
                          <method.icon size={20} />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold text-white mb-1">
                            {method.title}
                          </h4>
                          <p className="text-emerald-400 font-medium mb-2">
                            {method.value}
                          </p>
                          <p className="text-gray-300 text-sm">
                            {method.description}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card>
                <h4 className="text-lg font-semibold text-white mb-4">
                  빠른 연락하기
                </h4>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="primary"
                    className="flex-1"
                    onClick={() => window.location.href = `mailto:${PERSONAL_INFO.email}`}
                  >
                    <FaEnvelope />
                    이메일 보내기
                  </Button>
                  <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => window.open(PERSONAL_INFO.github, '_blank')}
                  >
                    <FaGithub />
                    GitHub 방문
                  </Button>
                </div>
              </Card>
            </motion.div>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Card>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                  <h4 className="text-lg font-semibold text-white">
                    현재 상태
                  </h4>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">구직 상태</span>
                    <span className="text-emerald-400 font-medium">적극 구직 중</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">선호 근무형태</span>
                    <span className="text-blue-400 font-medium">정규직/계약직</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">희망 직무</span>
                    <span className="text-purple-400 font-medium">백엔드 개발자</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">근무 가능지역</span>
                    <span className="text-orange-400 font-medium">서울/경기</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card>
              <h3 className="text-2xl font-semibold text-white mb-6">
                메시지 보내기
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      이름 *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-colors"
                      placeholder="홍길동"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      이메일 *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-colors"
                      placeholder="hello@example.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    제목 *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-slate-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-colors"
                    placeholder="프로젝트 제안, 면접 제안 등"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    메시지 *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-slate-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-colors resize-none"
                    placeholder="안녕하세요! 귀하의 포트폴리오를 보고 연락드립니다..."
                  />
                </div>
                
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  <FaPaperPlane />
                  {isSubmitting ? '전송 중...' : '메시지 전송'}
                </Button>
              </form>

              <div className="mt-6 pt-6 border-t border-gray-700">
                <p className="text-center text-sm text-gray-400">
                  일반적으로 24시간 이내에 답변드립니다 📧
                </p>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Thank You Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Card>
            <div className="max-w-3xl mx-auto">
              <div className="text-5xl mb-6">🤝</div>
              <h3 className="text-2xl font-semibold text-white mb-4">
                함께 성장하고 싶습니다
              </h3>
              <p className="text-gray-300 leading-relaxed">
                새로운 도전과 학습 기회를 통해 더 나은 개발자가 되고 싶습니다. 
                여러분의 팀과 함께 의미 있는 프로젝트를 만들어나가고 싶습니다. 
                언제든 편하게 연락해주세요!
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;