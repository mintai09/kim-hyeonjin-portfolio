import { motion } from 'framer-motion';

const TechStack = ({ skills, showLevel = false }) => {
  return (
    <div className="space-y-6">
      {skills.map((category, categoryIndex) => (
        <motion.div
          key={category.category}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h3 className="text-xl font-semibold text-white border-l-4 border-emerald-400 pl-4">
            {category.category}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {category.skills.map((skill, skillIndex) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                viewport={{ once: true }}
                className="glass rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-medium">{skill.name}</span>
                  {showLevel && (
                    <span className="text-emerald-400 text-sm font-mono">
                      {skill.level}%
                    </span>
                  )}
                </div>
                
                {showLevel && (
                  <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: (categoryIndex * 0.1) + (skillIndex * 0.1) }}
                      viewport={{ once: true }}
                      className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 rounded-full"
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export const CoreSkills = ({ skills }) => {
  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {skills.map((skill, index) => (
        <motion.div
          key={skill.name}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="glass rounded-xl p-6 text-center cursor-pointer group"
        >
          <div className="text-4xl mb-3 group-hover:animate-bounce">
            {skill.icon}
          </div>
          <div className="text-white font-medium text-sm">
            {skill.name}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default TechStack;