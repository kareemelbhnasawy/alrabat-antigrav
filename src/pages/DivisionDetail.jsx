import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import divisions from '../data/divisions';
import services from '../data/services';
import projects from '../data/projects';

const DivisionDetail = () => {
    const { slug } = useParams();
    const division = divisions.find(d => d.slug === slug);

    if (!division) {
        return <Navigate to="/divisions" replace />;
    }

    const divisionServices = services.filter(s => s.divisionSlugs.includes(slug));
    const divisionProjects = projects.filter(p => p.divisionSlugs.includes(slug));

    return (
        <div>
            <div className="relative bg-[var(--color-primary)] text-white py-24 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-black/20 z-0"></div>
                <div
                    className="absolute top-0 left-0 w-full h-2 z-20"
                    style={{ backgroundColor: `var(${division.accentVar})` }}
                ></div>
                <div className="container mx-auto px-4 relative z-10">
                    <span
                        className="inline-block px-3 py-1 rounded-full text-sm font-bold mb-4 bg-white/10 backdrop-blur-sm"
                        style={{ color: `var(${division.accentVar})` }}
                    >
                        DIVISION
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">{division.name}</h1>
                    <p className="text-xl text-gray-200 max-w-3xl">{division.summary}</p>
                </div>
            </div>

            {/* Overview & Services */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2">
                            <SectionTitle title="Overview" align="left" className="mb-8" />
                            <p className="text-lg text-gray-600 mb-12 leading-relaxed">
                                The {division.name} division at Alrabat SE is dedicated to providing specialized solutions that meet the unique challenges of our clients. With a focus on precision and efficiency, we leverage advanced technology and deep industry expertise.
                            </p>

                            <h3 className="text-2xl font-bold mb-6">Key Services</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                {divisionServices.map(service => (
                                    <Card key={service.id} className="p-6 h-full border-l-4" style={{ borderLeftColor: `var(${division.accentVar})` }}>
                                        <h4 className="font-bold text-lg mb-2">{service.name}</h4>
                                        <p className="text-sm text-gray-600 mb-4">{service.shortDescription}</p>
                                        <Link to="/services" className="text-sm font-bold text-[var(--color-primary)] hover:underline flex items-center">
                                            Learn more <ArrowRight size={14} className="ml-1" />
                                        </Link>
                                    </Card>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="bg-gray-50 p-8 rounded-lg sticky top-24">
                                <h3 className="text-xl font-bold mb-6">Capabilities</h3>
                                <ul className="space-y-4">
                                    <li className="flex items-center text-gray-700">
                                        <CheckCircle size={18} className="mr-3" style={{ color: `var(${division.accentVar})` }} />
                                        Specialized Equipment
                                    </li>
                                    <li className="flex items-center text-gray-700">
                                        <CheckCircle size={18} className="mr-3" style={{ color: `var(${division.accentVar})` }} />
                                        Expert Engineering Team
                                    </li>
                                    <li className="flex items-center text-gray-700">
                                        <CheckCircle size={18} className="mr-3" style={{ color: `var(${division.accentVar})` }} />
                                        ISO Certified Processes
                                    </li>
                                    <li className="flex items-center text-gray-700">
                                        <CheckCircle size={18} className="mr-3" style={{ color: `var(${division.accentVar})` }} />
                                        Proven Track Record
                                    </li>
                                </ul>

                                <div className="mt-8 pt-8 border-t border-gray-200">
                                    <h4 className="font-bold mb-2">Need these services?</h4>
                                    <p className="text-sm text-gray-500 mb-4">Contact our team to discuss your project requirements.</p>
                                    <Link
                                        to="/contact"
                                        className="block w-full py-3 text-center rounded bg-[var(--color-primary)] text-white font-bold hover:bg-opacity-90 transition-colors"
                                    >
                                        Get in Touch
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Projects */}
            {divisionProjects.length > 0 && (
                <section className="py-20 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <SectionTitle title="Related Projects" subtitle="Our Experience" align="center" />
                        <div className="grid md:grid-cols-3 gap-8">
                            {divisionProjects.slice(0, 3).map(project => (
                                <Card key={project.id} className="group">
                                    <div className="h-48 bg-gray-200 relative overflow-hidden">
                                        <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-bold text-xl">
                                            {project.name}
                                        </div>
                                        <div className="absolute inset-0 bg-[var(--color-primary)]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                            <span className="text-white font-bold border border-white px-4 py-2 rounded">View Details</span>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h4 className="font-bold text-lg mb-2">{project.name}</h4>
                                        <p className="text-sm text-gray-500 mb-2">{project.location}</p>
                                        <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
                                            {project.scopeSummary}
                                        </p>
                                    </div>
                                </Card>
                            ))}
                        </div>
                        <div className="text-center mt-12">
                            <Link to="/projects" className="inline-flex items-center font-bold text-[var(--color-primary)] hover:text-[var(--color-accent)]">
                                View All Projects <ArrowRight size={20} className="ml-2" />
                            </Link>
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
};

export default DivisionDetail;
