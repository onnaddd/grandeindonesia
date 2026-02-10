export default function Stats() {
    const stats = [
        { icon: "inventory_2", value: "150+", label: "Products Available" },
        { icon: "handshake", value: "50+", label: "Trusted Partners" },
        { icon: "calendar_month", value: "10+", label: "Years Experience" },
    ];

    return (
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
                <div key={index} className="flex flex-col items-center sm:items-start p-8 rounded-2xl bg-white dark:bg-white/5 border border-[#e7deda] dark:border-white/10 shadow-sm hover:shadow-md transition-shadow group">
                    <div className="mb-4 p-3 rounded-full bg-primary/10 text-primary dark:text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined">{stat.icon}</span>
                    </div>
                    <p className="text-secondary font-heading text-4xl sm:text-5xl font-bold mb-1">{stat.value}</p>
                    <p className="text-text-main dark:text-gray-200 font-medium text-lg">{stat.label}</p>
                </div>
            ))}
        </section>
    );
}
