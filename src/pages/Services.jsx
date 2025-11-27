import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import services from '../data/services';
import divisions from '../data/divisions';

const Services = () => {
    return (
        <div>
            <Hero
                title="Our Services"
                subtitle="Comprehensive ground engineering and infrastructure solutions."
            />

            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid gap-16">
                        {services.map((service, index) => {
                            // Find related division for color
                            const primaryDivision = divisions.find(d => d.slug === service.divisionSlugs[0]);
                            const accentColor = primaryDivision ? `var(${primaryDivision.accentVar})` : 'var(--color-accent)';

                            return (
                                <div key={service.id} id={service.id} className="scroll-mt-32">
                                    <div className={`grid md:grid-cols-12 gap-8 items-start ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>

                                        {/* Content */}
                                        <div className={`md:col-span-7 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="h-px w-12 bg-gray-300"></div>
                                                <span className="text-sm font-bold uppercase tracking-wider text-gray-500">
                                                    {primaryDivision?.name || 'Service'}
                                                </span>
                                            </div>

                                            <h2 className="text-3xl font-bold mb-4 text-[var(--color-primary)]">{service.name}</h2>
                                            <p className="text-lg text-gray-600 mb-8">{service.shortDescription}</p>

                                            <div className="bg-gray-50 rounded-xl p-8 border border-gray-100">
                                                <h3 className="font-bold mb-6 flex items-center">
                                                    <span className="w-2 h-2 rounded-full mr-3" style={{ backgroundColor: accentColor }}></span>
                                                    Key Capabilities
                                                </h3>
                                                <div className="grid sm:grid-cols-2 gap-4">
                                                    {service.bullets.map((bullet, idx) => (
                                                        <div key={idx} className="flex items-start">
                                                            <Check size={18} className="mt-1 mr-3 flex-shrink-0 text-gray-400" />
                                                            <span className="text-gray-700 text-sm">{bullet}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Visual/Card */}
                                        <div className={`md:col-span-5 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                                            <Card className="h-full min-h-[300px] flex items-center justify-center bg-[var(--color-primary)] text-white p-8 relative overflow-hidden">
                                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                                                <div className="relative z-10 text-center">
                                                    <h3 className="text-2xl font-bold mb-2">{service.name}</h3>
                                                    <div className="w-12 h-1 bg-white/30 mx-auto my-4"></div>
                                                    <Link
                                                        to={`/divisions/${service.divisionSlugs[0]}`}
                                                        className="inline-block text-sm font-bold border border-white/30 px-4 py-2 rounded hover:bg-white hover:text-[var(--color-primary)] transition-colors"
                                                    >
                                                        View Division
                                                    </Link>
                                                </div>
                                            </Card>
                                        </div>

                                    </div>
                                    {index < services.length - 1 && (
                                        <div className="h-px bg-gray-100 w-full mt-16"></div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
