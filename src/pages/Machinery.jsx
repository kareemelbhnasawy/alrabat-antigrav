import React from 'react';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import machinery from '../data/machinery';

const Machinery = () => {
    return (
        <div>
            <Hero
                title="Our Machinery"
                subtitle="A state-of-the-art fleet ensuring efficiency and reliability."
            />

            <section className="py-20">
                <div className="container mx-auto px-4">
                    <SectionTitle title="Equipment Fleet" subtitle="Capabilities" align="center" />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {machinery.map((item, index) => (
                            <Card key={index} className="p-6 relative overflow-hidden group">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="text-4xl font-bold text-[var(--color-primary)] opacity-20 group-hover:opacity-100 transition-opacity">
                                        {item.count}
                                    </div>
                                    {item.status === 'coming-soon' && (
                                        <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded">
                                            Coming Soon
                                        </span>
                                    )}
                                </div>
                                <h3 className="text-xl font-bold mb-2 text-gray-800">{item.name}</h3>
                                <p className="text-sm text-gray-500">{item.description}</p>

                                <div className="absolute bottom-0 right-0 w-16 h-16 bg-[var(--color-accent)]/5 rounded-tl-full -mr-4 -mb-4"></div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Machinery;
