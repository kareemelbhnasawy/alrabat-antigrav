import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Briefcase, Building2, HardHat } from 'lucide-react';
import projects from '../data/projects';
import divisions from '../data/divisions';
import Hero from '../components/Hero';
import Button from '../components/Button';

const ProjectDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const project = projects.find(p => p.id === id);

    useEffect(() => {
        if (!project) {
            navigate('/projects');
        }
    }, [project, navigate]);

    if (!project) return null;

    const relatedDivisions = divisions.filter(d => project.divisionSlugs.includes(d.slug));

    return (
        <div className="min-h-screen bg-gray-50">
            <Hero
                title={project.name}
                subtitle={project.scopeSummary}
                backgroundImage={project.image}
                height="h-[60vh]"
            />

            <div className="container mx-auto px-4 py-16">
                <Link to="/projects" className="inline-flex items-center text-[var(--color-primary)] hover:text-[var(--color-accent)] mb-8 font-medium transition-colors">
                    <ArrowLeft size={20} className="mr-2" /> Back to Projects
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-[var(--border-radius)] p-8 shadow-sm border border-gray-100"
                        >
                            <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-6 border-b border-gray-100 pb-4">Project Overview</h2>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                {project.description || "Detailed description coming soon."}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-[var(--border-radius)] p-8 shadow-sm border border-gray-100"
                        >
                            <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-6 border-b border-gray-100 pb-4">Scope of Works</h2>
                            <div className="flex flex-wrap gap-3">
                                {project.scopeSummary.split('|').map((scope, index) => (
                                    <span key={index} className="px-4 py-2 bg-gray-100 text-[var(--color-primary)] rounded-full font-medium text-sm">
                                        {scope.trim()}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-[var(--border-radius)] p-8 shadow-sm border-t-4 border-[var(--color-accent)]"
                        >
                            <h3 className="text-xl font-bold text-[var(--color-primary)] mb-6">Project Details</h3>
                            <ul className="space-y-6">
                                <li className="flex items-start">
                                    <MapPin className="text-[var(--color-accent)] mt-1 mr-3 shrink-0" size={20} />
                                    <div>
                                        <span className="block text-sm text-gray-400 font-medium uppercase tracking-wider">Location</span>
                                        <span className="text-gray-800 font-medium">{project.location}</span>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <Building2 className="text-[var(--color-accent)] mt-1 mr-3 shrink-0" size={20} />
                                    <div>
                                        <span className="block text-sm text-gray-400 font-medium uppercase tracking-wider">Client</span>
                                        <span className="text-gray-800 font-medium">{project.client}</span>
                                    </div>
                                </li>
                                {project.consultant && (
                                    <li className="flex items-start">
                                        <Briefcase className="text-[var(--color-accent)] mt-1 mr-3 shrink-0" size={20} />
                                        <div>
                                            <span className="block text-sm text-gray-400 font-medium uppercase tracking-wider">Consultant</span>
                                            <span className="text-gray-800 font-medium">{project.consultant}</span>
                                        </div>
                                    </li>
                                )}
                                {project.role && (
                                    <li className="flex items-start">
                                        <HardHat className="text-[var(--color-accent)] mt-1 mr-3 shrink-0" size={20} />
                                        <div>
                                            <span className="block text-sm text-gray-400 font-medium uppercase tracking-wider">Role</span>
                                            <span className="text-gray-800 font-medium">{project.role}</span>
                                        </div>
                                    </li>
                                )}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-[var(--color-primary)] rounded-[var(--border-radius)] p-8 text-white"
                        >
                            <h3 className="text-xl font-bold mb-4">Related Divisions</h3>
                            <div className="space-y-3">
                                {relatedDivisions.map(div => (
                                    <Link
                                        key={div.slug}
                                        to={`/divisions/${div.slug}`}
                                        className="block p-3 bg-white/10 hover:bg-white/20 rounded transition-colors"
                                    >
                                        {div.name}
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetail;
