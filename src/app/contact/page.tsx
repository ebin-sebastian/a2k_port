"use client";

import Header from "@/components/layout/Header";

import ContactForm from "@/components/ui/ContactForm";
import { motion } from "framer-motion";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-[#050505]">
            <Header />

            <div className="pt-32 md:pt-48 px-8 md:px-16 mb-24 min-h-[80vh] flex flex-col justify-center">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
                    {/* Left Column: Context & Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-7"
                    >
                        <span className="text-[10px] uppercase tracking-[0.5em] text-[#db520d] block mb-8 font-bold">
                            Get in Touch
                        </span>
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-[0.9] mb-16 text-white">
                            Let's Create <br />
                            <span className="text-zinc-700">Together.</span>
                        </h1>

                        <div className="space-y-12">
                            <div className="group space-y-6">
                                <span className="text-[10px] uppercase tracking-[0.5em] text-[#db520d] block mb-4 font-bold">Inquiries</span>
                                <div>
                                    <a
                                        href="mailto:sendittoakshay@gmail.com"
                                        className="text-2xl md:text-4xl font-light underline underline-offset-8 decoration-zinc-800 hover:decoration-white transition-all duration-700 text-white"
                                    >
                                        sendittoakshay@gmail.com
                                    </a>
                                </div>

                                <div className="flex flex-wrap items-center gap-6 pt-4">
                                    <a
                                        href="tel:+919074647422"
                                        className="text-2xl md:text-3xl font-light tracking-wide text-zinc-300 hover:text-white transition-colors duration-300"
                                    >
                                        +91 9074647422
                                    </a>

                                    <motion.a
                                        href="https://wa.me/919074647422"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{
                                            scale: 1.04,
                                            backgroundColor: "#25D366",
                                            borderColor: "#25D366",
                                            color: "#050505",
                                        }}
                                        whileTap={{ scale: 0.97 }}
                                        transition={{ duration: 0.25, ease: "easeOut" }}
                                        className="inline-flex items-center gap-3 px-7 py-3.5 border border-zinc-700 bg-zinc-900/60 text-white text-xs uppercase tracking-[0.3em] font-bold"
                                    >
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            aria-hidden="true"
                                            className="w-4 h-4 shrink-0"
                                        >
                                            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.328-5.109-4.453-5.266-4.656-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.609.172.313.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.391 1.469.313.156.484.125.672-.078.188-.203.766-.891.969-1.203.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
                                        </svg>
                                        <span>WhatsApp</span>
                                    </motion.a>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <span className="text-[10px] uppercase tracking-[0.5em] text-[#db520d] block mb-4 font-bold">Connect</span>
                                <div className="flex gap-8">
                                    <a href="https://www.instagram.com/akshaymen/" target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors duration-500">Instagram</a>
                                    <a href="https://vimeo.com/user175957220" target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors duration-500">Vimeo</a>
                                    <a href="https://www.linkedin.com/in/akshay-menon-135635190/" target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors duration-500">LinkedIn</a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Contact Form */}
                    <div className="lg:col-span-5 flex items-end">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="w-full bg-zinc-900/30 p-8 md:p-12 border border-zinc-800/50 backdrop-blur-sm"
                        >
                            <h3 className="text-xl font-bold uppercase tracking-widest text-white mb-8">Send a Message</h3>
                            <ContactForm />
                        </motion.div>
                    </div>
                </div>
            </div>

            <footer className="py-12 text-center">
                <div className="text-[9px] uppercase tracking-[0.4em] text-zinc-800 font-bold cursor-default">
                    © 2026 <span className="hover:text-[#db520d] transition-colors duration-300">nodeleap studios</span> x <span className="hover:text-white transition-colors duration-300">aachath akshay menon</span>
                </div>
            </footer>
        </main>
    );
}
