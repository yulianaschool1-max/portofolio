import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const Blogs = () => {
  const { toast } = useToast();

  const articles = [
    {
      id: 1,
      title: 'Pentingnya Risk Assessment di Era Digital',
      excerpt: 'Mengapa analisis risiko menjadi semakin krusial dalam transformasi digital workplace modern...',
      date: '2026-02-01',
      category: 'Risk Management',
      image: 'https://images.unsplash.com/photo-1632299407244-b8e654adb18a',
    },
    {
      id: 2,
      title: 'Ergonomi Workspace Modern',
      excerpt: 'Panduan praktis menciptakan lingkungan kerja yang ergonomis untuk produktivitas optimal...',
      date: '2026-01-25',
      category: 'Ergonomics',
      image: 'https://images.unsplash.com/photo-1632299407244-b8e654adb18a',
    },
    {
      id: 3,
      title: 'Tren Keselamatan Kerja 2026',
      excerpt: 'Eksplorasi tren terkini dalam teknologi dan praktik keselamatan kerja untuk tahun ini...',
      date: '2026-01-15',
      category: 'Trends',
      image: 'https://images.unsplash.com/photo-1632299407244-b8e654adb18a',
    },
    {
      id: 4,
      title: 'Graphic Design untuk Kampanye K3 Efektif',
      excerpt: 'Strategi visual communication yang powerful untuk meningkatkan awareness keselamatan...',
      date: '2026-01-10',
      category: 'Design',
      image: 'https://images.unsplash.com/photo-1632299407244-b8e654adb18a',
    },
  ];

  const handleReadMore = (articleTitle) => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry!",
      description: `Article "${articleTitle}" - You can request full blog implementation in your next prompt! 🚀`,
    });
  };

  return (
    <section id="blogs" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Blogs</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Insights and articles on workplace safety and design
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {articles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">{article.category}</Badge>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3 mr-1" />
                    {new Date(article.date).toLocaleDateString('id-ID', { 
                      year: 'numeric', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </div>
                </div>
                <h3 className="text-xl font-bold group-hover:text-blue-600 transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {article.excerpt}
                </p>
                <Button
                  variant="ghost"
                  className="w-full group/btn"
                  onClick={() => handleReadMore(article.title)}
                >
                  Baca Selengkapnya
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;