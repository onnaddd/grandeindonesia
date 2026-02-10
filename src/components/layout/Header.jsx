import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full bg-white/90 dark:bg-[#1a100b]/90 backdrop-blur-md border-b border-[#f5f1f0] dark:border-white/10">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-10 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="size-8 rounded bg-primary flex items-center justify-center text-white">
                        <span className="material-symbols-outlined">change_history</span>
                    </div>
                    <Link to="/" className="font-heading text-xl font-bold tracking-tight text-text-main dark:text-white">Grande Indonesia</Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link className="text-sm font-medium hover:text-primary transition-colors" to="/">Home</Link>
                    <Link className="text-sm font-medium hover:text-primary transition-colors" to="/services">Services</Link>
                    <Link className="text-sm font-medium hover:text-primary transition-colors" to="/products">Products</Link>
                    <Link className="text-sm font-medium hover:text-primary transition-colors" to="/partners">Partners</Link>
                    <Link className="text-sm font-medium hover:text-primary transition-colors" to="/contact">Contact</Link>
                </nav>

                <button className="hidden md:flex bg-primary hover:bg-primary/90 text-white text-sm font-bold h-10 px-5 rounded-lg items-center justify-center transition-colors shadow-sm shadow-primary/30">
                    Get a Quote
                </button>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-text-main dark:text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    <span className="material-symbols-outlined">menu</span>
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-[#1a100b] border-b border-[#f5f1f0] dark:border-white/10 py-4 px-4 flex flex-col gap-4 shadow-lg">
                    <Link className="text-sm font-medium hover:text-primary transition-colors" to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                    <Link className="text-sm font-medium hover:text-primary transition-colors" to="/services" onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
                    <Link className="text-sm font-medium hover:text-primary transition-colors" to="/products" onClick={() => setIsMobileMenuOpen(false)}>Products</Link>
                    <Link className="text-sm font-medium hover:text-primary transition-colors" to="/partners" onClick={() => setIsMobileMenuOpen(false)}>Partners</Link>
                    <Link className="text-sm font-medium hover:text-primary transition-colors" to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
                    <button className="bg-primary hover:bg-primary/90 text-white text-sm font-bold h-10 px-5 rounded-lg items-center justify-center transition-colors shadow-sm shadow-primary/30 w-full">
                        Get a Quote
                    </button>
                </div>
            )}
        </header>
    );
}
