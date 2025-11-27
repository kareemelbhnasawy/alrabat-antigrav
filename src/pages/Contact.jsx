import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Button from '../components/Button';

const Contact = () => {
    return (
        <div>
            <Hero
                title="Contact Us"
                subtitle="Get in touch with our team for your next project."
            />

            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16">

                        {/* Contact Info */}
                        <div>
                            <SectionTitle title="Get In Touch" align="left" className="mb-8" />
                            <p className="text-lg text-gray-600 mb-12">
                                Whether you have a question about our services, need a quote, or want to discuss a partnership, our team is ready to assist you.
                            </p>

                            <div className="space-y-8">
                                <div className="flex items-start">
                                    <div className="bg-[var(--color-primary)] text-white p-4 rounded-lg mr-6">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-xl mb-1">Head Office</h4>
                                        <p className="text-gray-600">
                                            Office 123, Business Tower<br />
                                            Business Bay, Dubai, UAE
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="bg-[var(--color-primary)] text-white p-4 rounded-lg mr-6">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-xl mb-1">Phone</h4>
                                        <p className="text-gray-600">+971 4 000 0000</p>
                                        <p className="text-gray-500 text-sm">Mon-Fri, 9am - 6pm</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="bg-[var(--color-primary)] text-white p-4 rounded-lg mr-6">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-xl mb-1">Email</h4>
                                        <p className="text-gray-600">info@alrabat.ae</p>
                                        <p className="text-gray-600">tenders@alrabat.ae</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <Card className="p-8 md:p-10">
                            <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                                        <input
                                            type="text"
                                            className="w-full px-4 py-3 rounded border border-gray-300 focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-colors"
                                            placeholder="Your Name"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                                        <input
                                            type="email"
                                            className="w-full px-4 py-3 rounded border border-gray-300 focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-colors"
                                            placeholder="your@email.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 rounded border border-gray-300 focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-colors"
                                        placeholder="Project Inquiry"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                                    <textarea
                                        rows="4"
                                        className="w-full px-4 py-3 rounded border border-gray-300 focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-colors"
                                        placeholder="Tell us about your project..."
                                    ></textarea>
                                </div>

                                <Button type="submit" className="w-full">Send Message</Button>
                            </form>
                        </Card>

                    </div>
                </div>
            </section>

            {/* Map Placeholder */}
            <section className="h-96 bg-gray-200 relative">
                <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-bold text-xl">
                    Google Maps Embed Placeholder
                </div>
            </section>
        </div>
    );
};

export default Contact;
