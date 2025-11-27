import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import Card from '../components/Card';
import divisions from '../data/divisions';

const Divisions = () => {
    return (
        <div>
            <Hero
                title="Our Divisions"
                subtitle="Six specialized units working in harmony to deliver integrated solutions."
            />

            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {divisions.map((div) => (
                            <Card key={div.slug} className="flex flex-col h-full group">
                                <div
                                    className="h-3 w-full"
                                    style={{ backgroundColor: `var(${div.accentVar})` }}
                                ></div>
                                <div className="p-8 flex-grow flex flex-col">
                                    <h2 className="text-2xl font-bold mb-4 group-hover:text-[var(--color-accent)] transition-colors">
                                        {div.name}
                                    </h2>
                                    <p className="text-gray-600 mb-8 flex-grow leading-relaxed">
                                        {div.summary}
                                    </p>
                                    <Link
                                        to={`/divisions/${div.slug}`}
                                        className="mt-auto inline-flex items-center justify-center px-6 py-3 border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-bold rounded hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300"
                                    >
                                        Explore Division <ArrowRight size={18} className="ml-2" />
                                    </Link>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Divisions;
