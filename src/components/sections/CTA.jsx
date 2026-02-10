export default function CTA() {
    return (
        <section className="rounded-3xl bg-black dark:bg-[#151515] overflow-hidden relative isolate">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ff661a_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="relative px-6 py-16 sm:px-12 sm:py-20 flex flex-col items-center text-center gap-8">
                <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white max-w-2xl">Ready to transform your business infrastructure?</h2>
                <p className="text-gray-400 text-lg max-w-xl">Join hundreds of satisfied partners who trust Grande Indonesia for their professional needs.</p>
                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                    <button className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 rounded-lg transition-colors min-w-[160px]">
                        Get Started
                    </button>
                    <button className="bg-white/10 hover:bg-white/20 text-white font-bold h-12 px-8 rounded-lg transition-colors backdrop-blur-sm min-w-[160px]">
                        Contact Sales
                    </button>
                </div>
            </div>
        </section>
    );
}
