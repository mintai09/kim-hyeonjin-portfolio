import { motion } from 'framer-motion';
import { FaGraduationCap, FaTrophy, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';

const Timeline = ({ items }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'education':
        return <FaGraduationCap className="text-blue-400" />;
      case 'award':
        return <FaTrophy className="text-yellow-400" />;
      default:
        return <FaGraduationCap className="text-blue-400" />;
    }
  };

  return (
    <div className="space-y-8">
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="relative flex items-start gap-6"
        >
          {/* Timeline line */}
          {index !== items.length - 1 && (
            <div className="absolute left-6 top-12 w-0.5 h-full bg-gradient-to-b from-blue-500/50 to-purple-500/50" />
          )}
          
          {/* Icon */}
          <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full shadow-lg">
            {getIcon(item.type)}
          </div>
          
          {/* Content */}
          <div className="flex-1 glass rounded-lg p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-1">
                  <FaCalendar className="w-3 h-3" />
                  <span>{item.period}</span>
                </div>
                {item.location && (
                  <div className="flex items-center gap-1">
                    <FaMapMarkerAlt className="w-3 h-3" />
                    <span>{item.location}</span>
                  </div>
                )}
              </div>
            </div>
            
            <p className="text-gray-300 mb-4">{item.description}</p>
            
            {item.organizer && (
              <p className="text-sm text-emerald-400 mb-3">
                주최: {item.organizer}
              </p>
            )}
            
            {item.achievements && (
              <ul className="space-y-1">
                {item.achievements.map((achievement, idx) => (
                  <li key={idx} className="text-sm text-gray-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full flex-shrink-0" />
                    {achievement}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Timeline;