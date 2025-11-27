import React from 'react';
import { Award, FileText, CheckCircle } from 'lucide-react';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import credentials from '../data/credentials';

const Credentials = () => {
    return (
        <div>
            <Hero
                title="Credentials & Certificates"
                subtitle="Certified excellence and compliance."
            />

            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {credentials.map((cred, index) => (
                            <Card key={index} className="p-8 border-t-4 border-t-[var(--color-primary)] hover:border-t-[var(--color-accent)] transition-colors">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="bg-gray-100 p-3 rounded-full">
                                        {cred.name.includes('ISO') ? <Award className="text-[var(--color-accent)]" /> : <FileText className="text-[var(--color-primary)]" />}
                                    </div>
                                    <span className="text-xs font-bold bg-gray-100 px-2 py-1 rounded text-gray-500 uppercase">
                                        {cred.issuingBody}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold mb-3">{cred.name}</h3>
                                <p className="text-gray-600 text-sm mb-6">{cred.description}</p>

                                <div className="flex items-center text-green-600 text-sm font-bold">
                                    <CheckCircle size={16} className="mr-2" />
                                    Active / Valid
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Credentials;
