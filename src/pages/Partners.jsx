export default function Partners() {
    const partners = [
        { name: "Partner Company A", description: "Mitra strategis dalam distribusi produk", logo: "apartment" },
        { name: "Partner Company B", description: "Partner manufaktur terpercaya", logo: "factory" },
        { name: "Partner Company C", description: "Jaringan retail nasional", logo: "store" },
        { name: "Partner Company D", description: "Kerjasama dengan institusi pemerintah", logo: "account_balance" },
        { name: "Partner Company E", description: "Partner proyek konstruksi", logo: "engineering" },
        { name: "Partner Company F", description: "Distributor regional", logo: "local_shipping" }
    ];

    return (
        <div className="flex-grow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
                {/* Header Section */}
                <div className="mb-12 sm:mb-16 max-w-2xl">
                    <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
                        Partner Kami
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                        Kami bangga telah menjalin kerjasama dengan berbagai perusahaan terkemuka untuk memberikan solusi terbaik bagi pelanggan.
                    </p>
                </div>

                {/* Partners Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {partners.map((partner, index) => (
                        <div key={index} className="flex flex-col items-center text-center bg-white dark:bg-[#2d221c] p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 dark:border-[#3a2e28] group">
                            <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <span className="material-symbols-outlined text-4xl text-slate-400 dark:text-slate-500 group-hover:text-primary transition-colors">{partner.logo}</span>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{partner.name}</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400">{partner.description}</p>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="mt-20 bg-primary/5 dark:bg-primary/10 rounded-3xl p-8 sm:p-12 text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-4">Ingin Bermitra dengan Kami?</h2>
                    <p className="text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
                        Kami selalu terbuka untuk menjalin kerjasama yang saling menguntungkan. Hubungi tim kami untuk mendiskusikan peluang kemitraan.
                    </p>
                    <a
                        href="/contact"
                        className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-primary hover:bg-primary-dark transition-colors shadow-lg shadow-primary/30"
                    >
                        Hubungi Tim Partnership
                    </a>
                </div>
            </div>
        </div>
    );
}
