export default function Services() {
    const services = [
        {
            title: "Konsultasi Bisnis",
            description: "Tim ahli kami siap memberikan konsultasi menyeluruh untuk membantu mengidentifikasi kebutuhan bisnis Anda dan memberikan solusi yang tepat.",
            features: ["Analisis kebutuhan", "Rekomendasi produk", "Strategi implementasi", "Evaluasi berkala"],
            icon: "business_center"
        },
        {
            title: "Distribusi Produk",
            description: "Jaringan distribusi luas ke seluruh Indonesia dengan pengiriman cepat, aman, dan terpercaya.",
            features: ["Pengiriman nasional", "Tracking real-time", "Asuransi pengiriman", "Same-day delivery"],
            icon: "local_shipping"
        },
        {
            title: "Dukungan Teknis",
            description: "Tim teknisi profesional siap membantu instalasi, pemeliharaan, dan troubleshooting produk Anda.",
            features: ["Instalasi profesional", "Maintenance berkala", "Troubleshooting 24/7", "Remote support"],
            icon: "build"
        },
        {
            title: "Program Kemitraan",
            description: "Bergabung dengan program kemitraan kami untuk mengembangkan bisnis bersama dengan dukungan penuh.",
            features: ["Harga khusus partner", "Training & sertifikasi", "Marketing support", "Dedicated account manager"],
            icon: "handshake"
        }
    ];

    return (
        <div className="flex-grow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
                {/* Header Section */}
                <div className="mb-12 sm:mb-16 max-w-2xl">
                    <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
                        Layanan Kami
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                        Solusi lengkap untuk mendukung pertumbuhan bisnis Anda. Dari konsultasi hingga dukungan teknis pasca penjualan.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="group bg-white dark:bg-[#2d221c] p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 dark:border-[#3a2e28]">
                            <div className="flex flex-col h-full">
                                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                                    <span className="material-symbols-outlined text-3xl text-primary">{service.icon}</span>
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{service.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-grow">{service.description}</p>

                                <ul className="space-y-3">
                                    {service.features.map((feature, i) => (
                                        <li key={i} className="flex items-center text-sm text-slate-700 dark:text-slate-300">
                                            <span className="material-symbols-outlined text-[18px] text-green-500 mr-2">check_circle</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
