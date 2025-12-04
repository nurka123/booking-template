import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Sparkles, ShieldCheck, Star } from 'lucide-react';
import { siteConfig } from './config/siteConfig';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Button } from './components/ui/Button';
import { BookingWizard } from './features/booking/BookingWizard';
import { AdminDashboard } from './features/admin/AdminDashboard';
import { CURRENT_USER } from './services/mockData';

// Icon mapping helper since we store icon strings in config
const IconMap: Record<string, React.ElementType> = {
  Award, Sparkles, ShieldCheck
};

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans">
      <Header 
        onBookClick={() => setIsBookingOpen(true)} 
        isAdmin={CURRENT_USER.role === 'admin'}
        onAdminClick={() => setIsAdminOpen(true)}
      />

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
             <img 
              src={siteConfig.hero.backgroundImage} 
              alt="Hero Background" 
              className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent"></div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10 text-center max-w-4xl px-4"
          >
            <h1 className="text-4xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              {siteConfig.hero.title}
            </h1>
            <p className="text-lg md:text-2xl text-slate-200 mb-10 font-light max-w-2xl mx-auto">
              {siteConfig.hero.subtitle}
            </p>
            <Button 
                variant="secondary" 
                size="lg"
                onClick={() => setIsBookingOpen(true)}
                className="shadow-lg shadow-accent/20"
            >
              {siteConfig.hero.ctaText}
            </Button>
          </motion.div>
        </section>

        {/* Features Section */}
        {siteConfig.features.show && (
          <section id="features" className="py-24 bg-white">
            <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
              <div className="text-center mb-16">
                <span className="text-accent font-medium tracking-widest uppercase text-sm">Our Promise</span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mt-2">{siteConfig.features.title}</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {siteConfig.features.items.map((feature, idx) => {
                  const Icon = IconMap[feature.icon] || Sparkles;
                  return (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="text-center p-6"
                    >
                      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-accent">
                        <Icon size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Services Section */}
        <section id="services" className="py-24 bg-slate-50">
          <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
             <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <div>
                   <span className="text-accent font-medium tracking-widest uppercase text-sm">Menu</span>
                   <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mt-2">{siteConfig.services.title}</h2>
                </div>
                <Button variant="outline" className="mt-4 md:mt-0" onClick={() => setIsBookingOpen(true)}>
                    View Full Menu
                </Button>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {siteConfig.services.items.map((service, idx) => (
                 <motion.div 
                    key={service.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                 >
                    <div className="h-64 overflow-hidden">
                      <img 
                        src={service.image} 
                        alt={service.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                         <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">{service.name}</h3>
                         <span className="font-serif text-lg text-primary">${service.price}</span>
                      </div>
                      <p className="text-slate-500 mb-4 text-sm line-clamp-2">{service.description}</p>
                      <button 
                        onClick={() => setIsBookingOpen(true)}
                        className="text-sm font-semibold uppercase tracking-wide text-slate-800 border-b border-transparent hover:border-accent transition-all pb-0.5"
                      >
                        Book This
                      </button>
                    </div>
                 </motion.div>
               ))}
             </div>
          </div>
        </section>

        {/* Reviews Section */}
        {siteConfig.reviews.show && (
          <section id="reviews" className="py-24 bg-primary text-white">
            <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-16">{siteConfig.reviews.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {siteConfig.reviews.items.map((review, idx) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15 }}
                    className="bg-slate-800/50 p-8 rounded-2xl backdrop-blur-sm"
                  >
                    <div className="flex gap-1 text-accent mb-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-slate-600"} />
                      ))}
                    </div>
                    <p className="text-slate-300 mb-6 italic leading-relaxed">"{review.text}"</p>
                    <p className="font-bold text-white">— {review.author}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />

      {/* Overlays */}
      <BookingWizard isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      <AdminDashboard isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
    </div>
  );
}

export default App;