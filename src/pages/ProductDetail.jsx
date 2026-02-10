import { useParams } from 'react-router-dom';

export default function ProductDetail() {
    const { id } = useParams();

    // In a real app, we would fetch product data based on ID.
    // For now, we'll hardcode the content to match the provided design.

    return (
        <div className="flex flex-col w-full max-w-7xl mx-auto gap-8">
            {/* Breadcrumbs */}
            <nav className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-0 overflow-x-auto whitespace-nowrap pb-2">
                <a className="hover:text-primary transition-colors" href="/">Home</a>
                <span className="mx-2 text-gray-400">/</span>
                <a className="hover:text-primary transition-colors" href="/products">Products</a>
                <span className="mx-2 text-gray-400">/</span>
                <a className="hover:text-primary transition-colors" href="#">Industrial</a>
                <span className="mx-2 text-gray-400">/</span>
                <span className="text-gray-900 dark:text-white font-medium">Industrial Power Tool Pro-X</span>
            </nav>

            {/* Product Hero Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                {/* Left: Gallery */}
                <div className="flex flex-col gap-4">
                    <div className="aspect-[4/3] w-full bg-white dark:bg-surface-dark rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 relative group">
                        <div
                            className="w-full h-full bg-center bg-cover bg-no-repeat transform group-hover:scale-105 transition-transform duration-500"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAf51Kb93FZJBQ8Uk_AM9puP9Q3Epbz9_oWLXWAOw4y_adQT6qWoJoEfdYuCH-ZFhzqttNsQ8eL7T7GAHU7BrYNetzdTjkZF3ymBLhElmpWrYMVju647HXm3CuwuG542yTqG10ztI6YhDXGOZGwIg8H96jwB24H8H9xBNF5SGdPmk81tzAj-j3F1y-v7WshmfMhY8qh9qfzqWHdvKQvXx_QSyjsoZv5EaPoJJYYBriouc2ZaTelliXtFl5lP3Txr0AsEXSRuqxxmYU')" }}
                        ></div>
                        <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 shadow-sm">
                            Best Seller
                        </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        <button className="aspect-square rounded-lg overflow-hidden border-2 border-primary ring-2 ring-primary/20 relative">
                            <div
                                className="w-full h-full bg-center bg-cover"
                                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuADXYe16xqorhiwFvZ8R217tuZT3NIF4NB0hirUf1oEggkeLsWi1foBewqduLH0fIRnM2Ug2ZbryxUtVCHDCPefKVEnGJV6eO2KdV2W4emOBKYCSKf1I4Kk4h5eHQ-pDvwFNUDCr3_YSZQa9B6YnOgufNSpfxaoB-OSnKMCfttb7tRK39ZlNSW8YE0ltnAqfWIsReRxpMjr8Lr_UmWV2tDV6wRBBg9MKl8tEd4n2nUxj2NH8sB3Ioa-uG3-UKGj_lSZwEhmgLDftis')" }}
                            ></div>
                        </button>
                        <button className="aspect-square rounded-lg overflow-hidden border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600 transition-colors relative">
                            <div
                                className="w-full h-full bg-center bg-cover"
                                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDU0mbijrUmapwz6Z-meMojNrfjFEehNKjKs-7lMo2P6qg0syAxJMul6nd24FsZak6NV9Fg_VteqnV2izlMsyKQAnikLZvrSlZpUVR6vwMzdlg5PWL8ElibsKm6jcSCqAJD9IxscZxMgfAK9b25wfkvs6-lEfxy5dPJIN7O11mdVG2QkxV9stquUqDzpxlmuvU-Kxbzy0ZLi4PGepM4XKDcJAsyYrfJbrt_l2TNUBiTua18CmoZvVAIyIE_eJDhTaTROhKlY2-tWek')" }}
                            ></div>
                        </button>
                        <button className="aspect-square rounded-lg overflow-hidden border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600 transition-colors relative">
                            <div
                                className="w-full h-full bg-center bg-cover"
                                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCWCEXB49pktCOuhCHG9w58OVMqFJTG3xiCbrx2pVeQVCbNpESl9LkUQFoytJ9EHZpbVsGF4jwPe2q73WZWHueIzbKn1Iq1wM0tA-49tx4wZ-rxFU4nka9etu8N6adX6kqvq8ocFe0BHzKDRuPD-YBktvK9v_wY5ZxfrRRK0QAmeGGQd3tqgfKTF8V2iTqsrci4iM3oxLZWcC3LnUztRviveZgQXKxpJe5Kl2EmNefmT1bkTwZOeAhXy7Ky0XyuvLhPIVZLQrnyebE')" }}
                            ></div>
                        </button>
                        <button className="aspect-square rounded-lg overflow-hidden border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600 transition-colors flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                            <span className="material-symbols-outlined text-3xl">play_circle</span>
                        </button>
                    </div>
                </div>

                {/* Right: Info */}
                <div className="flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="inline-flex items-center rounded-full bg-green-50 dark:bg-green-900/30 px-3 py-1 text-xs font-medium text-green-700 dark:text-green-400 ring-1 ring-inset ring-green-600/20">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-600 dark:bg-green-400 mr-2"></span>
                            Available
                        </span>
                        <span className="inline-flex items-center rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300">
                            Heavy Machinery
                        </span>
                        <span className="inline-flex items-center rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300">
                            Model: GTX-2000
                        </span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white leading-tight mb-2">Industrial Power Tool Pro-X Series</h1>
                    <p className="text-lg text-primary font-semibold mb-6">Heavy Duty & Precision</p>
                    <div className="prose prose-sm dark:prose-invert text-gray-600 dark:text-gray-300 mb-8 max-w-none">
                        <p>Designed for professional contractors and industrial applications, the Pro-X Series delivers unmatched torque and battery life. Features a brushless motor for extended durability and a rugged casing to withstand the toughest job sites.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 mb-8 pb-8 border-b border-gray-200 dark:border-gray-800">
                        <button className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold py-3.5 px-6 rounded-lg shadow-lg shadow-primary/25 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined">mail</span>
                            Hubungi untuk Info Harga
                        </button>
                        <button className="flex-1 sm:max-w-[200px] bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3.5 px-6 rounded-lg shadow-lg shadow-green-500/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path></svg>
                            WhatsApp
                        </button>
                    </div>
                    <div className="flex gap-8">
                        <div className="flex items-center gap-3">
                            <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">verified_user</span>
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-900 dark:text-white">1 Year Warranty</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Parts &amp; Service</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">local_shipping</span>
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-900 dark:text-white">Fast Delivery</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">All across Indonesia</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Specifications */}
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6 sm:p-8 mb-16">
                <div className="flex items-center gap-3 mb-6">
                    <span className="material-symbols-outlined text-primary text-2xl">tune</span>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Technical Specifications</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-0 md:gap-x-12">
                    <div className="divide-y divide-gray-100 dark:divide-gray-800">
                        <div className="grid grid-cols-2 py-4">
                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Power Output</dt>
                            <dd className="text-sm font-semibold text-gray-900 dark:text-white text-right">800 Watts</dd>
                        </div>
                        <div className="grid grid-cols-2 py-4">
                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Voltage</dt>
                            <dd className="text-sm font-semibold text-gray-900 dark:text-white text-right">18V Lithium-Ion</dd>
                        </div>
                        <div className="grid grid-cols-2 py-4">
                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">No Load Speed</dt>
                            <dd className="text-sm font-semibold text-gray-900 dark:text-white text-right">0-2400 RPM</dd>
                        </div>
                    </div>
                    <div className="divide-y divide-gray-100 dark:divide-gray-800 md:border-t-0 border-t border-gray-100 dark:border-gray-800">
                        <div className="grid grid-cols-2 py-4">
                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Chuck Capacity</dt>
                            <dd className="text-sm font-semibold text-gray-900 dark:text-white text-right">13mm (1/2")</dd>
                        </div>
                        <div className="grid grid-cols-2 py-4">
                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Weight (w/ battery)</dt>
                            <dd className="text-sm font-semibold text-gray-900 dark:text-white text-right">1.8 kg</dd>
                        </div>
                        <div className="grid grid-cols-2 py-4">
                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Warranty</dt>
                            <dd className="text-sm font-semibold text-gray-900 dark:text-white text-right">12 Months</dd>
                        </div>
                    </div>
                </div>
            </div>

            {/* Related Products */}
            <div className="mb-12">
                <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-8">Related Products</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Card 1 */}
                    <a className="group block bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:border-primary/50 dark:hover:border-primary/50 transition-all duration-300" href="#">
                        <div className="aspect-square bg-gray-100 dark:bg-gray-800 relative overflow-hidden">
                            <div
                                className="w-full h-full bg-center bg-cover transform group-hover:scale-110 transition-transform duration-500"
                                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuChq6llNg41QjafWTjovhnG1JdjZRk5Uy7i9BFPwzLMixDK1ZM7ZAjoNFbeiwqNk8SSbNvOZJKqu5e4ka7TSmBQruXdg33O9WOpvI4Fmt-dDkn0Modfu3dz-2h3FFKMquBUF5YLdUgdCP31pkNRBXMQ1XnI49-DSvE-RtAQ72haUK1p4jIJq3ru5h_oj5mUazJX-tffj7Es-J8roBbTbdL5BQ4dROZCHsZ-rGLYO9yG7aBe6gdZjtDtfKNab6qD-aqD_UbKfu_xetE')" }}
                            ></div>
                        </div>
                        <div className="p-4">
                            <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">Cutting</p>
                            <h4 className="text-base font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors mb-2">Circular Saw MAX</h4>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-500 dark:text-gray-400">Available</span>
                                <span className="material-symbols-outlined text-gray-400 group-hover:translate-x-1 transition-transform text-lg">arrow_forward</span>
                            </div>
                        </div>
                    </a>
                    {/* Card 2 */}
                    <a className="group block bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:border-primary/50 dark:hover:border-primary/50 transition-all duration-300" href="#">
                        <div className="aspect-square bg-gray-100 dark:bg-gray-800 relative overflow-hidden">
                            <div
                                className="w-full h-full bg-center bg-cover transform group-hover:scale-110 transition-transform duration-500"
                                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB0OkAEXhaMUzrk8WlFAdSc3E-S0-uSOgPRkMUaXyUw44LP5Eq4QF2_BCfWurp4xoNaRuheDbvwtlTpkAuMBMqmZx3aCBYU20s3p8vittrjEUv8hTxesBUtAvVdKUmFlp68b58f0O2ljd4JUdkFGwgLRDBJSYDnkM_PxPCAKpku9F_dkdT4qFdJy6Gsr7UERvoeSZ5gEOZFsymlbsN9PQx6pigBubcatCr3yhErm-MiPAM72_8XZpTAAa9pDN0OGcqILf15BCgeEiE')" }}
                            ></div>
                        </div>
                        <div className="p-4">
                            <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">Finishing</p>
                            <h4 className="text-base font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors mb-2">Orbital Sander Pro</h4>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-500 dark:text-gray-400">Available</span>
                                <span className="material-symbols-outlined text-gray-400 group-hover:translate-x-1 transition-transform text-lg">arrow_forward</span>
                            </div>
                        </div>
                    </a>
                    {/* Card 3 */}
                    <a className="group block bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:border-primary/50 dark:hover:border-primary/50 transition-all duration-300" href="#">
                        <div className="aspect-square bg-gray-100 dark:bg-gray-800 relative overflow-hidden">
                            <div
                                className="w-full h-full bg-center bg-cover transform group-hover:scale-110 transition-transform duration-500"
                                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBNDRmLBSn7hLsxxpgmj8aV4Bymg2Ami0dGQjHBxo3QxnflJfia5NgpUa8GvaRvXP47gfueoZFuQ5g9DOWg82XZMiv6N13iP1tQCRq2a2wXjUdsl13qIkZVOaHfo9qq0g4b8VrsubsCVM5qrDDcQodPknqVn0Nn4U1yTVCpLCxFo5BRxOlspGGY1AH9kKeKEVBXBA4irfUhmM_ODDqycyxGSBPxzdhQo8uOIl8-i9Wc4cEx_VXoBoZ97IPYD_UwybNFk6CRXvGtTGI')" }}
                            ></div>
                        </div>
                        <div className="p-4">
                            <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">Grinding</p>
                            <h4 className="text-base font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors mb-2">Angle Grinder 900W</h4>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-500 dark:text-gray-400">Low Stock</span>
                                <span className="material-symbols-outlined text-gray-400 group-hover:translate-x-1 transition-transform text-lg">arrow_forward</span>
                            </div>
                        </div>
                    </a>
                    {/* Card 4 */}
                    <a className="group block bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:border-primary/50 dark:hover:border-primary/50 transition-all duration-300" href="#">
                        <div className="aspect-square bg-gray-100 dark:bg-gray-800 relative overflow-hidden">
                            <div
                                className="w-full h-full bg-center bg-cover transform group-hover:scale-110 transition-transform duration-500"
                                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDqU_mfx6gcNqGYDZ9g5BLa7pVWb-jQDshkkBwuy2_wwb0sF_NAxLJejUTwItX4GWAWb3zEh1EjZGxlDgcrnpSnahx2ztz5UlnNZiH43rokhonWh_HBPNDjjg6oz4Xix4F1SEFoNwVA1tYaigeL-P5TiLZrdO0F6PUTvFMEnwT0cupxAzRJhCQD2WdruVn1lx_F91ZMV93juodsDls4EZQsHEVad9U1KMY1E3iXt23Au1lpjFuzWFuk-1dfmjqAhjgs-qFH4bGQYPY')" }}
                            ></div>
                        </div>
                        <div className="p-4">
                            <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">Safety</p>
                            <h4 className="text-base font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors mb-2">Safety Gear Bundle</h4>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-500 dark:text-gray-400">Available</span>
                                <span className="material-symbols-outlined text-gray-400 group-hover:translate-x-1 transition-transform text-lg">arrow_forward</span>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </div>
    );
}
