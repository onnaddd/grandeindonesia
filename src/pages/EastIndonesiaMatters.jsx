const teamMembers = [
    { initials: 'AB', name: 'Armani Billardhi', role: 'Founder & CEO', color: 'bg-[#2BAD4E]' },
    { initials: 'DR', name: 'Dio Rizkyandita', role: 'Co-Founder & CFO', color: 'bg-[#2BAD4E]' },
    { initials: 'SW', name: 'Surya Wirawan', role: 'Co-Founder & CPO', color: 'bg-[#2BAD4E]' },
    { initials: 'SN', name: 'Sayyid Naufal', role: 'CMO', color: 'bg-yellow-300' },
    { initials: 'HH', name: 'Husein Habib', role: 'Head of Warehouse', color: 'bg-yellow-300' },
];

export default function EastIndonesiaMatters() {
    return (
        <div className="font-heading min-h-screen">

            {/* ── HERO ── */}
            <section className="bg-[#F15A22] min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 relative overflow-hidden">
                {/* dot texture */}
                <div
                    className="absolute inset-0 pointer-events-none opacity-20"
                    style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }}
                />

                {/* Logo */}
                <div className="relative mb-14">
                    <div className="inline-flex items-center gap-2 bg-white text-[#F15A22] px-5 py-2 rounded-lg">
                        <span className="text-2xl font-black tracking-tight">Grande</span>
                    </div>
                    <p className="text-white/70 text-xs font-bold tracking-[4px] uppercase mt-1">Indonesia</p>
                </div>

                {/* Headline */}
                <h1 className="relative text-white font-black italic uppercase leading-none tracking-tight mb-10"
                    style={{ fontSize: 'clamp(3.5rem, 14vw, 10rem)', lineHeight: '0.9' }}>
                    East<br />Indonesia<br />Matters
                </h1>

                {/* Subtext */}
                <p className="relative text-white/90 font-bold uppercase tracking-[2px] text-sm sm:text-base">
                    <span className="text-white">Grande Indonesia</span>, Special Campaign<br />
                    for <span className="text-white">Lombok Coffee Week 2026</span>
                </p>
            </section>

            {/* ── CAMPAIGN STORY ── */}
            <section className="bg-[#F15A22] border-t-2 border-white/20 px-6 py-20">
                <div className="max-w-3xl mx-auto">
                    <span className="inline-block border-2 border-white/50 text-white/80 text-xs font-bold tracking-[3px] uppercase px-4 py-1.5 rounded-full mb-8">
                        Kampanye
                    </span>
                    <h2 className="text-white font-black italic uppercase leading-none mb-12"
                        style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)' }}>
                        East<br />Indonesia<br />Matters
                    </h2>

                    <div className="space-y-7 text-white/90 leading-relaxed" style={{ fontSize: 'clamp(0.95rem, 2vw, 1.1rem)' }}>
                        <p>
                            <strong className="text-white">Sejarah sentralisasi industri, ekonomi &amp; politik yang berpusat pada Jawa selama masa pembangunan Indonesia; menjelma menjadi kutukan; diskriminasi dan ketimpangan terjadi untuk Timur Indonesia.</strong>{' '}
                            Narasi jauh dari pusat menjauhkan kita dari banyak hal. Masalah ini terjadi dengan nyata di banyak lini kehidupan. Bisnis F&amp;B salah satu korbannya.
                        </p>
                        <p>
                            <strong className="text-white">Akhirnya, para pelaku industri F&amp;B di wilayah timur seringkali harus berkompromi dengan rantai pasok yang terlampau panjang.</strong>{' '}
                            Ketergantungan suplai bahan baku kopi dan beverage dari Jawa atau Bali memunculkan masalah klasik: biaya logistik yang membengkak, ketersediaan stok yang tidak stabil, hingga melambatnya laju inovasi.
                        </p>
                        <p>
                            <strong className="text-white">Melalui kampanye "East Indonesia Matters", kami ingin menegaskan bahwa ekosistem HoReCa di Indonesia Timur memiliki potensi raksasa. Kita berhak mendapatkan akses, standar kualitas, dan fair trade, peluang tumbuh yang setara dengan industri di kota-kota metropolitan sentral.</strong>
                        </p>
                        <p>
                            <strong className="text-white">Grande Indonesia hadir untuk memotong hambatan geografis tersebut dari hulu ke hilir. Sebagai pusat suplai B2B terintegrasi yang lahir di NTB, terutama untuk kebutuhan Kopi.</strong>{' '}
                            Kami ingin memastikan setiap hotel, restoran, dan kedai kopi di wilayah ini memiliki{' '}
                            <strong className="text-white">fondasi rantai pasok yang tangguh,</strong>{' '}
                            sehingga mereka bisa berhenti mengkhawatirkan masalah logistik dan{' '}
                            <strong className="text-white">mulai berfokus penuh untuk mendominasi pasar.</strong>
                        </p>
                    </div>
                </div>
            </section>

            {/* ── MISSION & VISION ── */}
            <section className="bg-white px-6 py-20">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-center font-black uppercase text-[#1A1A1A] mb-12"
                        style={{ fontSize: 'clamp(2rem, 6vw, 3.5rem)' }}>
                        Mission &amp; Vision
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Mission */}
                        <div className="bg-[#F15A22] rounded-2xl p-10 text-center text-white">
                            <span className="inline-block border-2 border-white/60 font-black uppercase tracking-widest text-lg px-8 py-2.5 rounded-full mb-7">
                                Mission
                            </span>
                            <p className="font-semibold leading-relaxed text-white/95">
                                Grande Indonesia solution of Bad Distribution, Poor Access, Market Pricing, Poor Quality Goods that happens in East Indonesia
                            </p>
                        </div>
                        {/* Vision */}
                        <div className="bg-[#2BAD4E] rounded-2xl p-10 text-center text-white">
                            <span className="inline-block border-2 border-white/60 font-black uppercase tracking-widest text-lg px-8 py-2.5 rounded-full mb-7">
                                Vision
                            </span>
                            <p className="font-semibold leading-relaxed text-white/95">
                                Establish Grande Indonesia as the Leading Food &amp; Beverage Supplier in East Indonesia
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── OUR TEAM ── */}
            <section className="bg-[#F15A22] px-6 py-20">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-white font-black uppercase mb-3"
                        style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)' }}>
                        Our Team
                    </h2>
                    <p className="text-white/80 mb-12 leading-relaxed max-w-xl">
                        Tim kami terdiri dari 8 orang tim dan 5 orang di antaranya sebagai leader untuk masing-masing posisi strategis. Kami mendedikasikan diri kami untuk pertumbuhan Grande hari ini dan seterusnya.
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                        {teamMembers.map((member) => (
                            <div key={member.name} className={`${member.color} rounded-2xl p-7 text-center`}>
                                <div className={`w-20 h-20 rounded-full mx-auto mb-5 flex items-center justify-center text-2xl font-black border-3 border-white/40 ${member.color === 'bg-yellow-300' ? 'bg-black/10 text-[#1A1A1A]' : 'bg-white/20 text-white'}`}>
                                    {member.initials}
                                </div>
                                <h3 className={`font-bold text-sm mb-1 ${member.color === 'bg-yellow-300' ? 'text-[#1A1A1A]' : 'text-white'}`}>
                                    {member.name}
                                </h3>
                                <p className={`text-xs font-medium ${member.color === 'bg-yellow-300' ? 'text-[#1A1A1A]/60' : 'text-white/75'}`}>
                                    {member.role}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer className="bg-[#1A1A1A] py-8 text-center text-white/40 text-sm tracking-wide px-6">
                © 2026 <span className="text-white/70 font-semibold">Grande Indonesia</span>
                &nbsp;·&nbsp; East Indonesia Matters &nbsp;·&nbsp; Lombok Coffee Week 2026
            </footer>
        </div>
    );
}
