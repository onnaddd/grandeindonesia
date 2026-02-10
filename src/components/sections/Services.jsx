export default function Services() {
    const services = [
        {
            icon: "work",
            title: "Professional Services",
            description: "Tailored business solutions designed to optimize your operational performance and efficiency."
        },
        {
            icon: "shopping_bag",
            title: "Quality Products",
            description: "Access a wide range of high-quality industrial and commercial products from top manufacturers."
        },
        {
            icon: "lightbulb",
            title: "Expert Consulting",
            description: "Strategic advice and industry insights to help drive your business forward in a competitive market."
        }
    ];

    return (
        <section className="flex flex-col gap-10">
            <div className="flex flex-col gap-4 text-center sm:text-left max-w-3xl">
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-main dark:text-white">Our Services</h2>
                <p className="text-text-muted dark:text-gray-400 text-lg">Comprehensive solutions tailored for your business needs, from strategy to implementation.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, index) => (
                    <div key={index} className="flex flex-col gap-4 p-6 rounded-2xl bg-white dark:bg-white/5 border border-[#e7deda] dark:border-white/10 hover:border-primary/50 dark:hover:border-primary/50 transition-colors">
                        <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="font-heading text-xl font-bold text-text-main dark:text-white">{service.title}</h3>
                            <p className="text-text-muted dark:text-gray-400 leading-relaxed">{service.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
