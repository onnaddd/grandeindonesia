import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ProductCatalog() {
    return (
        <div className="flex flex-col w-full max-w-7xl mx-auto gap-8 justify-center">
            {/* Page Header & Filters */}
            <div className="flex flex-col gap-8">
                <div className="flex flex-wrap justify-between items-end gap-6">
                    <div className="flex flex-col gap-3 max-w-2xl">
                        <h1 className="font-heading text-text-main dark:text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">Our Products</h1>
                        <p className="text-text-sub dark:text-gray-400 text-base md:text-lg font-normal leading-normal">
                            Explore our comprehensive range of business solutions designed for efficiency, durability, and modern aesthetics.
                        </p>
                    </div>
                </div>

                {/* Filter Bar */}
                <div className="bg-white dark:bg-surface-dark rounded-xl p-5 shadow-sm border border-border-light dark:border-border-dark">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                        {/* Search */}
                        <div className="md:col-span-5 flex flex-col gap-2">
                            <label className="text-text-main dark:text-gray-200 text-sm font-bold">Search</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-sub dark:text-gray-500">
                                    <span className="material-symbols-outlined">search</span>
                                </span>
                                <input
                                    className="w-full h-12 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark pl-11 pr-4 text-text-main dark:text-white placeholder:text-text-sub dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                    placeholder="Search products..."
                                />
                            </div>
                        </div>

                        {/* Category */}
                        <div className="md:col-span-3 flex flex-col gap-2">
                            <label className="text-text-main dark:text-gray-200 text-sm font-bold">Category</label>
                            <div className="relative">
                                <select className="w-full h-12 appearance-none rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark px-4 text-text-main dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all cursor-pointer">
                                    <option>All Categories</option>
                                    <option>Office Furniture</option>
                                    <option>Electronics</option>
                                    <option>Storage Solutions</option>
                                    <option>Accessories</option>
                                </select>
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-sub dark:text-gray-500">
                                    <span className="material-symbols-outlined">keyboard_arrow_down</span>
                                </span>
                            </div>
                        </div>

                        {/* Sort */}
                        <div className="md:col-span-3 flex flex-col gap-2">
                            <label className="text-text-main dark:text-gray-200 text-sm font-bold">Sort By</label>
                            <div className="relative">
                                <select className="w-full h-12 appearance-none rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark px-4 text-text-main dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all cursor-pointer">
                                    <option>Newest Arrivals</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                    <option>Name (A-Z)</option>
                                </select>
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-sub dark:text-gray-500">
                                    <span className="material-symbols-outlined">sort</span>
                                </span>
                            </div>
                        </div>

                        {/* Filter Button */}
                        <div className="md:col-span-1">
                            <button className="w-full h-12 flex items-center justify-center rounded-lg bg-primary hover:bg-primary/90 text-white transition-colors">
                                <span className="material-symbols-outlined">filter_list</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Product Card 1 */}
                <Link to="/products/1" className="group flex flex-col overflow-hidden rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <div className="relative h-64 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCFG8JNIIrazuFG6PHs1fcCJBCkLsrGBrfCA7PLba_STpmyMSWkYZAlomIIMGIAJhnSi7Am2pUISK5gFMLKHwfw6mQv-xNEN7CzREoj8EmqwyZKjJ-RXKsNWq77Nnn-oAIoFM1U7qPKupI05780l6TXj3P8SdhOH15bir3e2TbATuo1tCHkrlUnAstudgTeELVHh9HyJfJn6Bp9d2MEsCfL1I0IJaM83eEkJI72Pgb3zmVWeXAWsegc0n2eDLWMXSFHQneIoRWHqw0')" }}
                        >
                        </div>
                        <div className="absolute top-3 left-3">
                            <span className="px-3 py-1 text-xs font-bold text-white bg-primary rounded-full">New</span>
                        </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-text-sub dark:text-gray-400">Furniture</span>
                        </div>
                        <h3 className="text-xl font-heading font-bold text-text-main dark:text-white mb-2">ErgoMaster Pro Chair</h3>
                        <p className="text-sm text-text-sub dark:text-gray-400 line-clamp-2 mb-4">High-performance ergonomic chair with adjustable lumbar support and mesh back.</p>
                        <div className="mt-auto flex items-center justify-between border-t border-border-light dark:border-border-dark pt-4">
                            <span className="text-sm font-bold text-primary hover:text-primary/80 flex items-center gap-1 group/link">
                                View Details
                                <span className="material-symbols-outlined text-[18px] transition-transform group-hover/link:translate-x-1">arrow_forward</span>
                            </span>
                        </div>
                    </div>
                </Link>

                {/* Product Card 2 */}
                <Link to="/products/2" className="group flex flex-col overflow-hidden rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <div className="relative h-64 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCKjKX4YbNVaoiSRXPZNCV8tVt5uHRRe0Nn86h_4bs0TT6GNdFXjFb8Fm91SEA_u6SpaRKDczJA2HV9KgH8SULijivnz1CKGwyk9asP9q8n_oo_rnZQWqpA-mpXfqtkfK2VOg4tmljH0YwyQYcUQ3flpAASpCi6fqRFNi-e24qJ5v62aalOP4nV48MdxEJn2GoWz2ZC0GYJr6DiMEIaWPURrRlsoq7nCgdQsmuWiJwBR0kOOw2Eq51w-O2WM_1jekUFqD5CvszbeNw')" }}
                        >
                        </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-text-sub dark:text-gray-400">Workspaces</span>
                        </div>
                        <h3 className="text-xl font-heading font-bold text-text-main dark:text-white mb-2">Nordic Work Desk</h3>
                        <p className="text-sm text-text-sub dark:text-gray-400 line-clamp-2 mb-4">Clean lines and sturdy construction make this desk perfect for modern offices.</p>
                        <div className="mt-auto flex items-center justify-between border-t border-border-light dark:border-border-dark pt-4">
                            <span className="text-sm font-bold text-primary hover:text-primary/80 flex items-center gap-1 group/link">
                                View Details
                                <span className="material-symbols-outlined text-[18px] transition-transform group-hover/link:translate-x-1">arrow_forward</span>
                            </span>
                        </div>
                    </div>
                </Link>

                {/* Product Card 3 */}
                <Link to="/products/3" className="group flex flex-col overflow-hidden rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <div className="relative h-64 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC7_4YcDdm0QJ48-jpgBU0Ug9nKGhyl_Mh6Ht1VfJ1HNk-lTfzPO3Qa9JT07pZPWI5pNu5VXk4iGkWda8GeATbFQQ76Euh9kbI98RL0lfRdvdpUlyyhm7GJnzxg6pZBPQ5g0ZBRdt8ZWrAszQFh6l4xgHPtPDOVph5KXdxf9KcwnsORgDQPQFfXucks3HB7JeUoTu9_vKK_gF6Ru0A9rjIwXvUp-odt2fGlzz3bCAZPGs3ux2Q3f4Do2HENe0OOzqSyMwKzgtk0BMM')" }}
                        >
                        </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-text-sub dark:text-gray-400">Lighting</span>
                        </div>
                        <h3 className="text-xl font-heading font-bold text-text-main dark:text-white mb-2">Lumina Pendant Light</h3>
                        <p className="text-sm text-text-sub dark:text-gray-400 line-clamp-2 mb-4">Industrial style hanging light fixture, ideal for conference rooms and reception areas.</p>
                        <div className="mt-auto flex items-center justify-between border-t border-border-light dark:border-border-dark pt-4">
                            <span className="text-sm font-bold text-primary hover:text-primary/80 flex items-center gap-1 group/link">
                                View Details
                                <span className="material-symbols-outlined text-[18px] transition-transform group-hover/link:translate-x-1">arrow_forward</span>
                            </span>
                        </div>
                    </div>
                </Link>

                {/* Product Card 4 */}
                <Link to="/products/4" className="group flex flex-col overflow-hidden rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <div className="relative h-64 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuALPqp_Tp-Y8iUSnH8zeEeCtvd9-btPhLx2-YDjeG-4XemR5v_Dfua4TKvlGSp2DqpKi7RQnGs1NCbA6uXhf--Z9KKMoknX8nFXTYJMD3amCW3B2HObnS8h7VOmxv7e78OYXiRgaekwu6sdWnUCnYC1wKU-6C8fm6gOhZ5_Pybo_uUJBrE-L8BKAMcLAMGfl7dlaR38fFcYepkvs-y913HT1DCs3Cpb4f7yLPo8iUbHybnqoRYf6nHIR2Sct8W-kmsdS-wkknLZv-I')" }}
                        >
                        </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-text-sub dark:text-gray-400">Meeting</span>
                        </div>
                        <h3 className="text-xl font-heading font-bold text-text-main dark:text-white mb-2">Executive Table Series</h3>
                        <p className="text-sm text-text-sub dark:text-gray-400 line-clamp-2 mb-4">Premium wood finish conference table with integrated cable management.</p>
                        <div className="mt-auto flex items-center justify-between border-t border-border-light dark:border-border-dark pt-4">
                            <span className="text-sm font-bold text-primary hover:text-primary/80 flex items-center gap-1 group/link">
                                View Details
                                <span className="material-symbols-outlined text-[18px] transition-transform group-hover/link:translate-x-1">arrow_forward</span>
                            </span>
                        </div>
                    </div>
                </Link>

                {/* Product Card 5 */}
                <Link to="/products/5" className="group flex flex-col overflow-hidden rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <div className="relative h-64 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCWVq2FXwMnRUy9Hjw_jyjWm4mOG_mUQ24FzQuXb0Q3e_y72x0eDb9bZIoCpRG2WCjjeEhrWsI811rm5XlCKYVwGJuCcVa2jLkp2TOluELlJirhpqmGdJET_bCVvpHGvCLFIEVH5NFBbOpc6CO9fqZ1OQTrLZYjfI1_Vd6XwYibQ_ACutsJguCzTlLckpugd_Vp3Yy9H2sv4Oqym684rmPi1aqcU4allrMCc2B8L34oTTxj9sUOUkFRpRSl1z5e1qUHt5CWx2hW3wU')" }}
                        >
                        </div>
                        <div className="absolute top-3 left-3">
                            <span className="px-3 py-1 text-xs font-bold text-white bg-red-500 rounded-full">Sale</span>
                        </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-text-sub dark:text-gray-400">Storage</span>
                        </div>
                        <h3 className="text-xl font-heading font-bold text-text-main dark:text-white mb-2">Steel Secure Cabinet</h3>
                        <p className="text-sm text-text-sub dark:text-gray-400 line-clamp-2 mb-4">Heavy-duty steel filing cabinet with fire-resistant coating and digital lock.</p>
                        <div className="mt-auto flex items-center justify-between border-t border-border-light dark:border-border-dark pt-4">
                            <span className="text-sm font-bold text-primary hover:text-primary/80 flex items-center gap-1 group/link">
                                View Details
                                <span className="material-symbols-outlined text-[18px] transition-transform group-hover/link:translate-x-1">arrow_forward</span>
                            </span>
                        </div>
                    </div>
                </Link>

                {/* Product Card 6 */}
                <Link to="/products/6" className="group flex flex-col overflow-hidden rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <div className="relative h-64 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA_6XrACmQt212eXN9NnqMcDD_158wh7FKdNLc2m9jc0ejgUzbNwbx_pIzYNCTB1Q2MZvD96NpM-Y4RiFA8LnMgoxzohM9P2ogTE2PECzGh8oUik6KL1SR4xf-HrwGkcH7qNlVMw5rIi-8YmkAcHy6tgGsNDtkXRFqmB3RFkm6Bo3Qu0z-g2ChK0DFismdrX3w-dEP3_PNgNf6NzBKZk4_bJvHuWJENFUsYpJWgHBKt2PIhyhEqKaQL4I2voMO3qHJE_4_JX_A46YA')" }}
                        >
                        </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-text-sub dark:text-gray-400">Accessories</span>
                        </div>
                        <h3 className="text-xl font-heading font-bold text-text-main dark:text-white mb-2">SilentWave Panels</h3>
                        <p className="text-sm text-text-sub dark:text-gray-400 line-clamp-2 mb-4">Decorative acoustic wall panels to reduce noise and improve focus in open offices.</p>
                        <div className="mt-auto flex items-center justify-between border-t border-border-light dark:border-border-dark pt-4">
                            <span className="text-sm font-bold text-primary hover:text-primary/80 flex items-center gap-1 group/link">
                                View Details
                                <span className="material-symbols-outlined text-[18px] transition-transform group-hover/link:translate-x-1">arrow_forward</span>
                            </span>
                        </div>
                    </div>
                </Link>
            </div>

            {/* Pagination */}
            <div className="flex justify-center pt-8">
                <nav className="flex items-center gap-1 rounded-lg bg-white dark:bg-surface-dark p-2 border border-border-light dark:border-border-dark shadow-sm">
                    <button className="flex h-10 w-10 items-center justify-center rounded-lg text-text-sub hover:bg-background-light dark:hover:bg-background-dark disabled:opacity-50 transition-colors">
                        <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white font-bold shadow-md">
                        1
                    </button>
                    <button className="flex h-10 w-10 items-center justify-center rounded-lg text-text-sub hover:bg-background-light dark:hover:bg-background-dark transition-colors font-medium">
                        2
                    </button>
                    <button className="flex h-10 w-10 items-center justify-center rounded-lg text-text-sub hover:bg-background-light dark:hover:bg-background-dark transition-colors font-medium">
                        3
                    </button>
                    <span className="flex h-10 w-10 items-center justify-center text-text-sub">...</span>
                    <button className="flex h-10 w-10 items-center justify-center rounded-lg text-text-sub hover:bg-background-light dark:hover:bg-background-dark transition-colors font-medium">
                        8
                    </button>
                    <button className="flex h-10 w-10 items-center justify-center rounded-lg text-text-sub hover:bg-background-light dark:hover:bg-background-dark transition-colors">
                        <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                </nav>
            </div>
        </div>
    );
}
