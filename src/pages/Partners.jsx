import React from 'react';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import partners from '../data/partners';

const Partners = () => {
    return (
        <div>
            <Hero
                title="Partners of Success"
                subtitle="Building long-term relationships with industry leaders."
            />

            <section className="py-20">
                <div className="container mx-auto px-4 text-center">
                    <SectionTitle title="Our Clients" align="center" />
                    <p className="max-w-2xl mx-auto text-gray-600 mb-16 text-lg">
                        We are proud to have worked with some of the most prestigious names in the region. Our partnerships are built on trust, reliability, and a shared vision for excellence.
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {partners.map((partner, index) => (
                            <Card key={index} className="p-8 flex items-center justify-center min-h-[160px] hover:border-[var(--color-accent)] transition-colors">
                                <span className="text-xl font-bold text-gray-400 group-hover:text-[var(--color-primary)] transition-colors">
                                    {partner}
                                </span>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Partners;
