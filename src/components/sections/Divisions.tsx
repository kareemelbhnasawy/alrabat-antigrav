
import { motion } from 'framer-motion';
import { Building2, HardHat, Briefcase, TrendingUp, ArrowRight } from 'lucide-react';

const divisions = [
  {
    id: 1,
    title: 'Construction',
    description: 'Delivering state-of-the-art infrastructure and commercial projects with precision engineering.',
    icon: HardHat,
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80'
  },
  {
    id: 2,
    title: 'Real Estate',
    description: 'Premium residential and commercial properties designed for modern living and business success.',
    icon: Building2,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80'
  },
  {
    id: 3,
    title: 'General Trading',
    description: 'Global sourcing and distribution of high-quality materials and equipment.',
    icon: Briefcase,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80'
  },
  {
    id: 4,
    title: 'Consultancy',
    description: 'Strategic insights and expert guidance to drive business growth and operational efficiency.',
    icon: TrendingUp,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80'
  }
];

const Divisions = () => {
  return (
    <section id="divisions" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-secondary font-medium tracking-wider uppercase text-sm mb-3">Our Expertise</h2>
          <h3 className="text-4xl font-bold font-heading text-primary">Business Divisions</h3>
          <div className="w-20 h-1 bg-secondary mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {divisions.map((division, index) => (
            <motion.div
              key={division.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={division.image} 
                  alt={division.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-60" />
              </div>
              
              <div className="relative p-8 -mt-12 bg-white mx-4 rounded-xl shadow-sm border border-gray-100 group-hover:-translate-y-2 transition-transform duration-300">
                <div className="w-12 h-12 bg-primary text-white rounded-lg flex items-center justify-center mb-4 shadow-lg group-hover:bg-secondary transition-colors duration-300">
                  <division.icon size={24} />
                </div>
                <h4 className="text-xl font-bold text-primary mb-3">{division.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {division.description}
                </p>
                <a href="#" className="inline-flex items-center text-secondary font-semibold text-sm hover:text-primary transition-colors">
                  Learn More <ArrowRight size={16} className="ml-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Divisions;
