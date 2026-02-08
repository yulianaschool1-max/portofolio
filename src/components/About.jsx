import React from 'react';
import { motion } from 'framer-motion';
import { Shield, LineChart, Users, Palette, Database } from 'lucide-react';
import { Card } from '@/components/ui/card';


const About = () => {
  const skills = [
    {
      icon: Shield,
      title: 'Risk Assessment',
      description: 'Comprehensive workplace hazard identification and mitigation strategies',
    },
    {
      icon: LineChart,
      title: 'Hazard Analysis',
      description: 'Data-driven safety analysis and reporting',
    },
    {
      icon: Users,
      title: 'Safety Management',
      description: 'K3 program implementation and team coordination',
    },
    {
      icon: Palette,
      title: 'Graphic Design',
      description: 'Visual communication for safety campaigns',
    },
    {
      icon: Database,
      title: 'Data Analysis',
      description: 'Statistical analysis for safety metrics',
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">About Me</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Passionate K3 student dedicated to creating safer work environments
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl transform rotate-3" />
              <img
                src="https://images.unsplash.com/photo-1575383596664-30f4489f9786"
                alt="Yuliana Fadhilah professional headshot"
                className="relative rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold">Keselamatan & Kesehatan Kerja Student</h3>
            <p className="text-muted-foreground leading-relaxed">
              Saya adalah mahasiswa K3 yang bersemangat dalam analisis risiko dan solusi keselamatan kerja. 
              Dengan kombinasi keahlian teknis dan kreativitas, saya berkomitmen untuk menciptakan lingkungan 
              kerja yang lebih aman melalui pendekatan berbasis data dan komunikasi visual yang efektif.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Pengalaman saya mencakup berbagai proyek risk assessment, implementasi program K3, dan 
              pengembangan materi kampanye keselamatan yang engaging dan informatif.
            </p>
          </motion.div>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg group-hover:scale-110 transition-transform">
                    <skill.icon className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="font-semibold">{skill.title}</h4>
                  <p className="text-sm text-muted-foreground">{skill.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;