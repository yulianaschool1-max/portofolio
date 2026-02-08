import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'Analisis Risiko Pabrik Tekstil',
      description: 'Comprehensive risk assessment untuk identifikasi bahaya di lingkungan manufaktur tekstil',
      category: 'Risk Assessment',
      image: 'https://images.unsplash.com/photo-1690166444493-b3f5fbcd4762',
      details: 'Melakukan analisis risiko menyeluruh pada pabrik tekstil dengan kapasitas 500 pekerja. Mengidentifikasi 47 potensi bahaya dan menyusun rekomendasi mitigasi yang komprehensif.',
    },
    {
      id: 2,
      title: 'Evaluasi Keselamatan Kantor',
      description: 'Audit K3 komprehensif untuk lingkungan kerja kantor modern',
      category: 'Risk Assessment',
      image: 'https://images.unsplash.com/photo-1690166444493-b3f5fbcd4762',
      details: 'Evaluasi keselamatan dan kesehatan kerja untuk gedung perkantoran 10 lantai, mencakup aspek ergonomi, kebakaran, dan evakuasi darurat.',
    },
    {
      id: 3,
      title: 'Audit K3 Rumah Sakit',
      description: 'Safety audit untuk fasilitas kesehatan dengan fokus pada penanganan bahan berbahaya',
      category: 'Risk Assessment',
      image: 'https://images.unsplash.com/photo-1690166444493-b3f5fbcd4762',
      details: 'Audit keselamatan menyeluruh di rumah sakit dengan perhatian khusus pada pengelolaan limbah medis, radiasi, dan keselamatan pasien.',
    },
    {
      id: 4,
      title: 'Poster K3',
      description: 'Desain poster kampanye keselamatan kerja yang engaging dan informatif',
      category: 'Graphic Design',
      image: 'https://images.unsplash.com/photo-1634401428317-c516141b3a07',
      details: 'Seri poster kampanye K3 dengan desain modern dan pesan yang mudah dipahami, disebarkan di berbagai industri untuk meningkatkan kesadaran keselamatan.',
    },
    {
      id: 5,
      title: 'Infografis Keselamatan',
      description: 'Visualisasi data keselamatan kerja untuk laporan tahunan',
      category: 'Graphic Design',
      image: 'https://images.unsplash.com/photo-1634401428317-c516141b3a07',
      details: 'Infografis komprehensif yang menampilkan statistik keselamatan, tren insiden, dan pencapaian program K3 dalam format visual yang menarik.',
    },
    {
      id: 6,
      title: 'Design Kampanye',
      description: 'Materi visual untuk kampanye kesadaran K3 di media sosial',
      category: 'Graphic Design',
      image: 'https://images.unsplash.com/photo-1634401428317-c516141b3a07',
      details: 'Kampanye digital multi-platform dengan konten visual yang konsisten, meningkatkan engagement kesadaran K3 hingga 300%.',
    },
  ];

  const filters = ['all', 'Risk Assessment', 'Graphic Design'];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Projects</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Showcase of my work in risk assessment and visual communication
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <Button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              variant={activeFilter === filter ? 'default' : 'outline'}
              className="capitalize"
            >
              {filter}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="bg-card border rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                      <ExternalLink className="text-white h-6 w-6" />
                    </div>
                  </div>
                  <div className="p-6">
                    <Badge className="mb-3">{project.category}</Badge>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">{project.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Details Modal */}
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl">{selectedProject?.title}</DialogTitle>
              <DialogDescription>
                <Badge className="mt-2">{selectedProject?.category}</Badge>
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <img
                src={selectedProject?.image}
                alt={selectedProject?.title}
                className="w-full rounded-lg"
              />
              <p className="text-foreground leading-relaxed">{selectedProject?.details}</p>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Projects;