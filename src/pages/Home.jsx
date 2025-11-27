import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import divisions from '../data/divisions';
import services from '../data/services';
import projects from '../data/projects';
import { kpis } from '../data/stats';

const Home = () => {
    const featuredServices = services.slice(0, 4);
    const featuredProjects = projects.filter(p => p.isMajor).slice(0, 3);

    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative bg-[var(--color-primary)] text-white min-h-[80vh] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)] to-transparent opacity-90"></div>
                    {/* Placeholder for hero image */}
                    <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block px-3 py-1 border border-[var(--color-accent)] text-[var(--color-accent)] rounded-full text-sm font-bold mb-6 tracking-wider">
                            EST. 2007
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                            Integrated Ground & <span className="text-[var(--color-accent)]">Infrastructure</span> Solutions
                        </h1>
                        <p className="text-xl text-gray-200 mb-8 max-w-lg">
                            THE BOND OF SUCCESS. Delivering precision engineering and construction excellence across the UAE.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Button to="/divisions" variant="primary">View Divisions</Button>
                            <Button to="/contact" variant="secondary">Talk to our team</Button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="hidden md:block"
                    >
                        {/* Abstract graphic or 3D element could go here */}
                        <div className="relative w-full aspect-square border-4 border-white/10 rounded-full flex items-center justify-center">
                            <div className="w-3/4 h-3/4 border-4 border-[var(--color-accent)]/30 rounded-full animate-pulse"></div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Strip */}
            <section className="bg-[var(--color-primary)] border-t border-white/10 py-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {kpis.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                                <div className="text-gray-400 text-sm uppercase tracking-wider">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Divisions Preview */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <SectionTitle
                        title="Our Divisions"
                        subtitle="Specialized Expertise"
                        align="center"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {divisions.map((div, index) => (
                            <Card key={div.slug} className="group relative h-full flex flex-col">
                                <div
                                    className="h-2 w-full"
                                    style={{ backgroundColor: `var(${div.accentVar})` }}
                                ></div>
                                <div className="p-8 flex-grow flex flex-col">
                                    <h3 className="text-2xl font-bold mb-4 group-hover:text-[var(--color-accent)] transition-colors">
                                        {div.name}
                                    </h3>
                                    <p className="text-gray-600 mb-6 flex-grow">
                                        {div.summary}
                                    </p>
                                    <Link
                                        to={`/divisions/${div.slug}`}
                                        className="inline-flex items-center font-bold text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors mt-auto"
                                    >
                                        View Division <ArrowRight size={16} className="ml-2" />
                                    </Link>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Overview */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <SectionTitle
                                title="Comprehensive Services"
                                subtitle="What We Do"
                                align="left"
                                className="mb-8"
                            />
                            <p className="text-lg text-gray-600 mb-8">
                                From deep foundations to marine works, we provide a full spectrum of ground engineering solutions tailored to your project needs.
                            </p>
                            <div className="space-y-4 mb-8">
                                {featuredServices.map(service => (
                                    <div key={service.id} className="flex items-start">
                                        <CheckCircle className="text-[var(--color-accent)] mt-1 mr-3 flex-shrink-0" size={20} />
                                        <div>
                                            <h4 className="font-bold text-lg">{service.name}</h4>
                                            <p className="text-gray-500 text-sm">{service.shortDescription}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Button to="/services" variant="outline">Explore All Services</Button>
                        </div>
                        <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1590644365607-1c5a38d07d36?q=80&w=2070&auto=format&fit=crop"
                                alt="Construction Site"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-[var(--color-primary)]/20"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Projects */}
            <section className="py-20 bg-[var(--color-primary)] text-white">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-end mb-12">
                        <SectionTitle
                            title="Featured Projects"
                            subtitle="Our Track Record"
                            align="left"
                            className="mb-0 text-white"
                        />
                        <Link to="/projects" className="hidden md:flex items-center text-white hover:text-[var(--color-accent)] transition-colors font-bold">
                            View All Projects <ArrowRight size={20} className="ml-2" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {featuredProjects.map(project => (
                            <motion.div
                                key={project.id}
                                whileHover={{ y: -10 }}
                                className="bg-white/5 border border-white/10 rounded-lg overflow-hidden"
                            >
                                <div className="h-48 bg-gray-800 relative">
                                    <img
                                        src={project.image || "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop"}
                                        alt={project.name}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/40"></div>
                                    <div className="absolute inset-0 flex items-center justify-center text-white/20 font-bold text-4xl opacity-0">
                                        {project.name.charAt(0)}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="text-[var(--color-accent)] text-sm font-bold mb-2 uppercase tracking-wider">
                                        {project.scopeSummary.split('|')[0]}
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{project.name}</h3>
                                    <p className="text-gray-400 text-sm mb-4">{project.location}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.divisionSlugs.slice(0, 2).map(slug => (
                                            <span key={slug} className="text-xs bg-white/10 px-2 py-1 rounded text-gray-300">
                                                {divisions.find(d => d.slug === slug)?.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-12 text-center md:hidden">
                        <Button to="/projects" variant="outline" className="border-white text-white hover:bg-white hover:text-[var(--color-primary)]">
                            View All Projects
                        </Button>
                    </div>
                </div>
            </section>

            {/* Partners Strip */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <p className="text-gray-500 uppercase tracking-widest font-bold mb-8">Trusted By Industry Leaders</p>
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        {['EMAAR', 'DAMAC', 'BINGHATTI', 'SHARJAH GOV', 'NAKHEEL'].map(partner => (
                            <div key={partner} className="text-2xl font-bold text-gray-400 hover:text-[var(--color-primary)] cursor-default">
                                {partner}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
