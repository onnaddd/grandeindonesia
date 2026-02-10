export default function Contact() {
    return (
        <div className="flex-grow">
            {/* Main Layout Container */}
            <div className="flex flex-col items-center w-full">
                {/* Content Area */}
                <div className="max-w-[1280px] w-full px-4 sm:px-10 py-12 flex flex-col gap-12">
                    {/* Header Section */}
                    <div className="flex flex-col max-w-[800px] gap-4">
                        <h1 className="text-text-main dark:text-white text-4xl sm:text-5xl font-black leading-tight tracking-tight">Get in Touch</h1>
                        <p className="text-text-muted dark:text-[#bda89f] text-lg font-normal leading-relaxed">
                            We are here to help and answer any question you might have. Fill out the form or reach us directly at our office. We look forward to hearing from you.
                        </p>
                    </div>
                    {/* Two Column Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-24">
                        {/* Left Column: Contact Info */}
                        <div className="flex flex-col gap-8">
                            {/* Info Block */}
                            <div className="flex flex-col gap-8">
                                <div className="flex flex-col gap-2 border-t border-[#e7deda] dark:border-[#3a2e28] pt-6">
                                    <span className="text-primary font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                                        <span className="material-symbols-outlined text-lg">location_on</span> Address
                                    </span>
                                    <p className="text-text-main dark:text-gray-200 text-base leading-relaxed mt-1">
                                        Grand Slipi Tower 9th Floor<br />
                                        Jl. Letjen S. Parman Kav. 22-24<br />
                                        Jakarta 11480, Indonesia
                                    </p>
                                </div>
                                <div className="flex flex-col gap-2 border-t border-[#e7deda] dark:border-[#3a2e28] pt-6">
                                    <span className="text-primary font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                                        <span className="material-symbols-outlined text-lg">call</span> Phone
                                    </span>
                                    <p className="text-text-main dark:text-gray-200 text-base leading-relaxed mt-1">
                                        +62 21 2902 2020
                                    </p>
                                    <p className="text-text-muted dark:text-[#bda89f] text-sm">Mon-Fri from 8am to 5pm.</p>
                                </div>
                                <div className="flex flex-col gap-2 border-t border-[#e7deda] dark:border-[#3a2e28] pt-6">
                                    <span className="text-primary font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                                        <span className="material-symbols-outlined text-lg">mail</span> Email
                                    </span>
                                    <p className="text-text-main dark:text-gray-200 text-base leading-relaxed mt-1">
                                        info@grande-indonesia.com
                                    </p>
                                    <p className="text-text-muted dark:text-[#bda89f] text-sm">We'll respond within 24 hours.</p>
                                </div>
                            </div>
                            {/* WhatsApp CTA */}
                            <div className="mt-4">
                                <button className="w-full sm:w-auto flex cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-[#25D366] hover:bg-[#20bd5a] text-white gap-3 text-sm font-bold shadow-sm transition-all">
                                    <span className="material-symbols-outlined text-[20px]">chat</span>
                                    <span>Chat on WhatsApp</span>
                                </button>
                            </div>
                        </div>
                        {/* Right Column: Contact Form */}
                        <div className="bg-white dark:bg-[#1a110d] p-6 sm:p-8 rounded-2xl shadow-sm border border-[#e7deda] dark:border-[#3a2e28]">
                            <form action="#" className="flex flex-col gap-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-text-main dark:text-gray-200 text-sm font-medium" htmlFor="name">Name</label>
                                        <input className="h-12 w-full rounded-lg border border-[#e7deda] dark:border-[#3a2e28] bg-[#f8f6f5] dark:bg-[#23160f] px-4 text-text-main dark:text-white text-sm placeholder:text-text-muted focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" id="name" placeholder="Your full name" type="text" />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-text-main dark:text-gray-200 text-sm font-medium" htmlFor="email">Email</label>
                                        <input className="h-12 w-full rounded-lg border border-[#e7deda] dark:border-[#3a2e28] bg-[#f8f6f5] dark:bg-[#23160f] px-4 text-text-main dark:text-white text-sm placeholder:text-text-muted focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" id="email" placeholder="you@company.com" type="email" />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-text-main dark:text-gray-200 text-sm font-medium" htmlFor="subject">Subject</label>
                                    <div className="relative">
                                        <select className="h-12 w-full appearance-none rounded-lg border border-[#e7deda] dark:border-[#3a2e28] bg-[#f8f6f5] dark:bg-[#23160f] px-4 text-text-main dark:text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" id="subject">
                                            <option>General Inquiry</option>
                                            <option>Product Support</option>
                                            <option>Partnership</option>
                                            <option>Other</option>
                                        </select>
                                        <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-text-muted">
                                            <span className="material-symbols-outlined text-sm">expand_more</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-text-main dark:text-gray-200 text-sm font-medium" htmlFor="message">Message</label>
                                    <textarea className="w-full rounded-lg border border-[#e7deda] dark:border-[#3a2e28] bg-[#f8f6f5] dark:bg-[#23160f] p-4 text-text-main dark:text-white text-sm placeholder:text-text-muted focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none" id="message" placeholder="How can we help you?" rows="5"></textarea>
                                </div>
                                <div className="flex justify-end pt-2">
                                    <button className="w-full sm:w-auto flex items-center justify-center rounded-lg h-12 px-8 bg-primary hover:bg-orange-600 text-white text-sm font-bold tracking-wide transition-colors shadow-sm" type="submit">
                                        Send Message
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                    {/* Map Section */}
                    <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-sm border border-[#e7deda] dark:border-[#3a2e28] relative bg-[#e7deda]">
                        <img alt="Map of Grande Indonesia office location in Jakarta" className="w-full h-full object-cover" data-alt="Grayscale map showing Jakarta streets and location pin" data-location="Jakarta, Indonesia" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFnDSsTZ4NUJPtyQwoKuYhJAcS7OBCEHpSTCx3CR0sKX5-zIxLANU8AURvv0XBxjScm5x2aa_6DayYzoW1ok6kODVuXcLFqdasfpzgv3WadZpJ9633JgNXdbBincYUBCmAf_G4JBDbSaBEKX1E0OslTNUOAbgYCBGqqU5B2blyjL4Kx2tmgUYCgkpQFys69biMLBNlPIBOwg8Y_2wZ-Z-wh61BYxBeZAmPB-Ze9v-vuEWUCE2wCfxfcJl6LJ0Br28zZeRASqFk_Sk" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                        {/* Overlay Card on Map */}
                        <div className="absolute bottom-6 left-6 bg-white dark:bg-[#1a110d] p-4 rounded-xl shadow-lg border border-gray-100 dark:border-[#3a2e28] flex items-center gap-4 max-w-xs">
                            <div className="size-10 rounded-full bg-primary flex items-center justify-center text-white shrink-0">
                                <span className="material-symbols-outlined">near_me</span>
                            </div>
                            <div>
                                <p className="text-xs text-text-muted dark:text-[#bda89f] font-medium uppercase">Our Location</p>
                                <p className="text-sm text-text-main dark:text-white font-bold">Grand Slipi Tower, Jakarta</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
