import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, Star, Badge as Certificate, Medal } from 'lucide-react';
import { Card } from '@/components/ui/card';

const Achievements = () => {
  const achievements = [
    {
      icon: Certificate,
      title: 'Sertifikat K3 Nasional',
      description: 'Certified in National Occupational Health & Safety Standards',
      year: '2025',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Trophy,
      title: 'Penghargaan Best Risk Assessment Project',
      description: 'Recognized for excellence in comprehensive workplace risk analysis',
      year: '2024',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Medal,
      title: 'Juara Kompetisi K3 Regional',
      description: 'First place in Regional Occupational Safety Competition',
      year: '2024',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Star,
      title: 'Sertifikat Graphic Design Professional',
      description: 'Professional certification in visual communication and design',
      year: '2023',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Award,
      title: 'Penghargaan Akademik Terbaik',
      description: 'Outstanding academic achievement in K3 studies',
      year: '2023',
      color: 'from-red-500 to-rose-500',
    },
  ];

  return (
    <section id="achievements" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Achievements</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Recognition and certifications earned throughout my journey
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
                {/* Animated Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <div className="relative flex flex-col items-center text-center space-y-4">
                  <div className={`p-4 bg-gradient-to-br ${achievement.color} rounded-full group-hover:scale-110 transition-transform duration-300`}>
                    <achievement.icon className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground">{achievement.year}</span>
                    <h3 className="text-lg font-bold mt-1 mb-2">{achievement.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;