import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Users, Heart, GraduationCap } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      icon: Briefcase,
      date: 'Jan 2025 - Present',
      position: 'K3 Intern',
      company: 'PT Keselamatan Industri Indonesia',
      description: 'Melakukan risk assessment di berbagai departemen, menyusun laporan keselamatan, dan berpartisipasi dalam audit K3 internal.',
    },
    {
      icon: Users,
      date: 'Aug 2024 - Dec 2024',
      position: 'Head of Safety Division',
      company: 'Organisasi Mahasiswa K3',
      description: 'Memimpin tim dalam menyelenggarakan workshop keselamatan kerja dan kampanye kesadaran K3 di kampus.',
    },
    {
      icon: Heart,
      date: 'Mar 2024 - Jul 2024',
      position: 'Safety Volunteer',
      company: 'Komunitas Peduli Keselamatan',
      description: 'Memberikan edukasi K3 kepada UMKM dan membantu implementasi prosedur keselamatan dasar.',
    },
    {
      icon: GraduationCap,
      date: 'Sep 2023 - Feb 2024',
      position: 'Research Assistant',
      company: 'University K3 Research Lab',
      description: 'Mengembangkan model risk assessment untuk industri manufaktur menggunakan pendekatan data-driven.',
    },
  ];

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Experience</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My journey in occupational health and safety
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-500 to-indigo-600" />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative grid md:grid-cols-2 gap-8 ${
                  index % 2 === 0 ? 'md:text-right' : 'md:flex-row-reverse'
                }`}
              >
                {/* Left/Right Content */}
                <div className={index % 2 === 0 ? 'md:pr-12' : 'md:col-start-2 md:pl-12'}>
                  <div className="bg-card border rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className={`flex items-center gap-3 mb-3 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg">
                        <exp.icon className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-sm font-medium text-muted-foreground">{exp.date}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-1">{exp.position}</h3>
                    <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">{exp.company}</p>
                    <p className="text-muted-foreground">{exp.description}</p>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="hidden md:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-4 h-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full border-4 border-background" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;