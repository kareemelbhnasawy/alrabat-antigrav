
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80" 
                alt="Office Meeting" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-secondary text-white p-8 rounded-xl shadow-xl hidden md:block">
              <p className="text-4xl font-bold font-heading">25+</p>
              <p className="text-sm font-medium uppercase tracking-wider">Years of<br/>Excellence</p>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-secondary font-medium tracking-wider uppercase text-sm mb-3">About Us</h2>
            <h3 className="text-4xl font-bold font-heading text-primary mb-6">Building Trust Through Quality & Integrity</h3>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Since our inception, Alrabat Group has been a pioneer in delivering exceptional value across multiple sectors. We believe in sustainable growth, driven by a commitment to our core values and the communities we serve.
            </p>

            <div className="space-y-4 mb-10">
              {[
                'Industry-leading expertise and innovation',
                'Commitment to sustainable and eco-friendly practices',
                'Global network of partners and suppliers',
                'Customer-centric approach in every project'
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="text-secondary shrink-0 mt-1" size={20} />
                  <p className="text-gray-700 font-medium">{item}</p>
                </div>
              ))}
            </div>

            <a 
              href="#contact" 
              className="inline-block bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-full font-semibold transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
              Discover More
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
