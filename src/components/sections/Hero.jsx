export default function Hero() {
    return (
        <section className="@container">
            <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-16 py-8">
                <div className="flex flex-col gap-6 flex-1 text-center lg:text-left">
                    <div className="flex flex-col gap-4">
                        <span className="text-secondary font-bold tracking-wider uppercase text-xs self-center lg:self-start bg-secondary/10 px-3 py-1 rounded-full">Established & Trusted</span>
                        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] text-text-main dark:text-white">
                            Grande Indonesia: Membangun Masa Depan dengan Inovasi Terpercaya
                        </h1>
                        <p className="text-text-muted dark:text-gray-300 text-lg max-w-2xl mx-auto lg:mx-0">
                            Professional business solutions and product provider empowering your growth with quality and expertise.
                        </p>
                    </div>
                    <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-2">
                        <button className="bg-primary hover:bg-primary/90 text-white text-base font-bold h-12 px-8 rounded-lg transition-all shadow-lg shadow-primary/25 flex items-center gap-2">
                            <span>Explore Products</span>
                            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                        </button>
                        <button className="bg-white dark:bg-white/10 border border-[#e7deda] dark:border-white/20 hover:bg-gray-50 dark:hover:bg-white/20 text-text-main dark:text-white text-base font-bold h-12 px-8 rounded-lg transition-colors">
                            Contact Us
                        </button>
                    </div>
                </div>
                <div className="w-full lg:w-1/2">
                    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-gray-200 dark:bg-gray-800">
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{
                                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDSx7fArGHKxKG1g0OPcoW_X-gO9wfPchp9VKCdCeP9n-5mhvT2wZKgGQVZzhMWsloG7yom7jxkbq9Pl7evzs1UCnATGot2S9gk_IRAcupARdMMK3VjfrE3UnoNd72tDKcpZdZMpYnMrvdGcWfaRbLci2IG-b9pV-5UH5Clz6jP9lxZeevKdcLOXCR-H8QvNvs6mffKj3cKoUN3ahKx2n8J9wQs9Nij9w5OVP0fF2NaeO2DR0dzVMju6N9HTzUdJtYTvo3A-oUbAa8')",
                            }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
