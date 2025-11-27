import React from 'react';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import team from '../data/team';

const Team = () => {
    return (
        <div>
            <Hero
                title="Our Team"
                subtitle="The people behind our success."
            />

            <section className="py-20">
                <div className="container mx-auto px-4">
                    <SectionTitle title="Leadership & Management" subtitle="Experts" align="center" />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {team.map((member, index) => (
                            <Card key={index} className="overflow-hidden group">
                                <div className="h-64 bg-gray-200 relative overflow-hidden">
                                    <img
                                        src={member.photo}
                                        alt={member.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-lg font-bold mb-1 text-[var(--color-primary)]">{member.name}</h3>
                                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)] mb-4">{member.title}</p>
                                    <p className="text-sm text-gray-500 line-clamp-3">{member.bio}</p>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Team;
