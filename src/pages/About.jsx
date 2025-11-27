import React from 'react';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import { CheckCircle } from 'lucide-react';

const About = () => {
    return (
        <div>
            <Hero
                title="About Alrabat SE"
                subtitle="Building on a legacy of trust and engineering excellence since 1980."
            />

            {/* Brand Story */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <SectionTitle title="Our Story" subtitle="History & Evolution" align="left" />
                            <div className="space-y-6 text-gray-600 text-lg">
                                <p>
                                    Alrabat SE is a Dubai-based engineering and construction brand, rooted in the wider Al Rabat Business Group which was founded in Egypt in 1980. The group has a long-standing history in real estate development, building contracting, and design.
                                </p>
                                <p>
                                    In 2007, Rabat Piling & Foundation Contracting was established in Dubai as a specialist foundation company. Over the years, we have expanded our expertise to cover multiple divisions across ground engineering, foundations, marine works, equipment, and infrastructure.
                                </p>
                                <p>
                                    Today, Alrabat SE stands as a trusted partner in the UAE construction sector, known for precision, confidence, and professional delivery of complex projects.
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute -inset-4 bg-[var(--color-accent)]/10 rounded-lg transform rotate-3"></div>
                            <img
                                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop"
                                alt="Construction History"
                                className="relative rounded-lg shadow-xl w-full h-auto"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Message from the Board */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-[var(--color-primary)] mb-8">Message from the Board</h2>
                        <blockquote className="text-2xl italic text-gray-600 mb-8 leading-relaxed">
                            "We are committed to delivering exceptional results through innovation and high-quality standards. Our expansion across the Gulf region is a testament to the strong relationships we have built with our clients and our relentless pursuit of engineering excellence."
                        </blockquote>
                        <div className="w-20 h-1 bg-[var(--color-accent)] mx-auto"></div>
                    </div>
                </div>
            </section>

            {/* Mission, Vision, Values */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-3 gap-8">
                        <Card className="p-8 border-t-4 border-t-[var(--color-primary)]">
                            <h3 className="text-2xl font-bold mb-4 text-[var(--color-primary)]">Mission</h3>
                            <p className="text-gray-600">
                                Provide fully tailored, integrated ground solutions that deliver the highest quality and exceptional customer satisfaction.
                            </p>
                        </Card>
                        <Card className="p-8 border-t-4 border-t-[var(--color-accent)]">
                            <h3 className="text-2xl font-bold mb-4 text-[var(--color-primary)]">Vision</h3>
                            <p className="text-gray-600">
                                Be a leader in ground solutions, setting industry standards for excellence. Seamlessly integrate advanced technologies and carefully tailored solutions with meticulous attention to detail.
                            </p>
                        </Card>
                        <Card className="p-8 border-t-4 border-t-[var(--color-primary)]">
                            <h3 className="text-2xl font-bold mb-4 text-[var(--color-primary)]">Values</h3>
                            <ul className="space-y-3">
                                {['Safety', 'Quality', 'Innovative Solutions', 'Reliability', 'Long-term Partnerships'].map(value => (
                                    <li key={value} className="flex items-center text-gray-600">
                                        <CheckCircle size={18} className="text-[var(--color-accent)] mr-2" />
                                        {value}
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Timeline Snippet */}
            <section className="py-20 bg-[var(--color-primary)] text-white">
                <div className="container mx-auto px-4">
                    <SectionTitle title="Our Journey" subtitle="Milestones" className="text-white" />
                    <div className="relative border-l-2 border-white/20 ml-4 md:ml-auto md:mr-auto md:w-2/3 pl-8 md:pl-0 space-y-12">
                        {[
                            { year: '1980', title: 'Foundation', desc: 'Al Rabat Business Group founded in Egypt.' },
                            { year: '2007', title: 'Dubai Expansion', desc: 'Rabat Piling & Foundation Contracting established in Dubai.' },
                            { year: '2015', title: 'Growth', desc: 'Expansion into multiple specialized divisions.' },
                            { year: '2024', title: 'Regional Leader', desc: 'Recognized as a top tier ground engineering partner in the UAE.' }
                        ].map((item, index) => (
                            <div key={index} className="relative md:flex items-center justify-between group">
                                <div className="absolute -left-[41px] md:left-auto md:right-1/2 md:mr-[-9px] w-5 h-5 bg-[var(--color-accent)] rounded-full border-4 border-[var(--color-primary)]"></div>
                                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'}`}>
                                    <span className="text-[var(--color-accent)] font-bold text-xl">{item.year}</span>
                                    <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                                    <p className="text-gray-300">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
