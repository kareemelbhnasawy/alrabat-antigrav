import React, { useState } from 'react';
import { Filter, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Card from '../components/Card';
import Button from '../components/Button';
import projects from '../data/projects';
import divisions from '../data/divisions';

const Projects = () => {
    const [filterDivision, setFilterDivision] = useState('all');
    const [filterType, setFilterType] = useState('all'); // Major vs Recent vs All

    const filteredProjects = projects.filter(project => {
        const matchesDivision = filterDivision === 'all' || project.divisionSlugs.includes(filterDivision);
        const matchesType = filterType === 'all' || (filterType === 'major' ? project.isMajor : !project.isMajor);
        return matchesDivision && matchesType;
    });

    return (
        <div>
            <Hero
                title="Our Projects"
                subtitle="A portfolio of excellence across the UAE."
            />

            <section className="py-12 border-b border-gray-100 sticky top-[80px] bg-white/95 backdrop-blur z-40 shadow-sm">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-2 text-gray-500">
                            <Filter size={20} />
                            <span className="font-bold">Filter By:</span>
                        </div>

                        <div className="flex flex-wrap gap-4 justify-center md:justify-end">
                            <select
                                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                                value={filterDivision}
                                onChange={(e) => setFilterDivision(e.target.value)}
                            >
                                <option value="all">All Divisions</option>
                                {divisions.map(div => (
                                    <option key={div.slug} value={div.slug}>{div.name}</option>
                                ))}
                            </select>

                            <select
                                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value)}
                            >
                                <option value="all">All Project Types</option>
                                <option value="major">Major Projects</option>
                                <option value="recent">Recent Projects</option>
                            </select>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    {filteredProjects.length === 0 ? (
                        <div className="text-center py-20 text-gray-500">
                            No projects found matching your filters.
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredProjects.map(project => (
                                <Card key={project.id} className="flex flex-col h-full group" hover={true}>
                                    <div className="h-56 bg-gray-800 relative overflow-hidden">
                                        <img
                                            src={project.image || "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop"}
                                            alt={project.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                            <span className="text-white font-medium text-sm">View Details</span>
                                        </div>
                                    </div>

                                    <div className="p-6 flex-grow flex flex-col text-sm">
                                        <div className="mb-4">
                                            <h3 className="text-xl font-bold text-[var(--color-primary)] mb-2 group-hover:text-[var(--color-accent)] transition-colors">
                                                <Link to={`/projects/${project.id}`}>
                                                    {project.name}
                                                </Link>
                                            </h3>
                                            <p className="text-sm text-gray-500 flex items-center">
                                                <MapPin size={14} className="mr-1" /> {project.location}
                                            </p>
                                        </div>

                                        <div className="space-y-2 mb-6 flex-grow">
                                            <p className="text-sm text-gray-600">
                                                <span className="font-semibold text-[var(--color-primary)]">Client:</span> {project.client}
                                            </p>
                                            <p className="text-sm text-gray-600">
                                                <span className="font-semibold text-[var(--color-primary)]">Scope:</span> {project.scopeSummary}
                                            </p>
                                        </div>

                                        <Link to={`/projects/${project.id}`} className="mt-auto">
                                            <Button variant="outline" className="w-full text-sm py-2">
                                                View Project
                                            </Button>
                                        </Link>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Projects;
