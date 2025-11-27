import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import { kpis, revenueByYear } from '../data/stats';

const Stats = () => {
    const maxRevenue = Math.max(...revenueByYear.map(d => d.value));

    return (
        <div>
            <Hero
                title="Stats & Growth"
                subtitle="Consistent growth driven by excellence and trust."
            />

            {/* KPIs */}
            <section className="py-20 bg-[var(--color-primary)] text-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                        {kpis.map((stat, index) => (
                            <div key={index}>
                                <div className="text-5xl md:text-6xl font-bold mb-4 text-[var(--color-accent)]">{stat.value}</div>
                                <div className="text-lg uppercase tracking-wider">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Growth Chart */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <SectionTitle title="Revenue Growth" subtitle="Financial Performance" align="center" />

                    <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                        <div className="h-80 flex items-end justify-between gap-4 px-4 pb-8 border-b border-gray-200">
                            {revenueByYear.map((data, index) => {
                                const heightPercentage = (data.value / maxRevenue) * 100;
                                return (
                                    <div key={data.year} className="flex flex-col items-center flex-1 group">
                                        <motion.div
                                            className="w-full bg-[var(--color-primary)] rounded-t-md relative group-hover:bg-[var(--color-accent)] transition-colors duration-300"
                                            initial={{ height: 0 }}
                                            whileInView={{ height: `${heightPercentage}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1, delay: index * 0.1 }}
                                        >
                                            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity font-bold text-[var(--color-accent)]">
                                                {data.value}M
                                            </div>
                                        </motion.div>
                                        <div className="mt-4 text-sm font-bold text-gray-500">{data.year}</div>
                                    </div>
                                );
                            })}
                        </div>
                        <p className="text-center mt-8 text-gray-500 italic">
                            Annual revenue in AED Millions (Approximate figures)
                        </p>
                    </div>
                </div>
            </section>

            {/* Narrative */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 max-w-3xl text-center">
                    <h3 className="text-2xl font-bold mb-6">A Trajectory of Success</h3>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        Since our establishment in Dubai in 2007, Alrabat SE has demonstrated steady and robust financial growth. Despite market fluctuations, our commitment to quality and diversification of services has allowed us to expand our footprint and revenue year after year. Our growth is a direct reflection of the trust our clients place in us.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default Stats;
