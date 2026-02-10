import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-white dark:bg-[#1a100b] border-t border-[#f5f1f0] dark:border-white/10 py-12">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-10 grid grid-cols-1 md:grid-cols-4 gap-10">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2">
                        <div className="size-6 rounded bg-primary flex items-center justify-center text-white">
                            <span className="material-symbols-outlined text-sm">change_history</span>
                        </div>
                        <span className="font-heading font-bold text-lg text-text-main dark:text-white">Grande Indonesia</span>
                    </div>
                    <p className="text-text-muted dark:text-gray-400 text-sm leading-relaxed">
                        Building the future with trusted innovation. Your partner in professional growth.
                    </p>
                </div>
                <div className="flex flex-col gap-4">
                    <h4 className="font-bold text-text-main dark:text-white">Company</h4>
                    <div className="flex flex-col gap-2 text-sm text-text-muted dark:text-gray-400">
                        <Link className="hover:text-primary transition-colors" to="/team">About Us</Link>
                        <a className="hover:text-primary transition-colors" href="#">Careers</a>
                        <a className="hover:text-primary transition-colors" href="#">Partners</a>
                        <a className="hover:text-primary transition-colors" href="#">News</a>
                    </div>
                </div>
                <div className="flex flex-col gap-4">
                    <h4 className="font-bold text-text-main dark:text-white">Resources</h4>
                    <div className="flex flex-col gap-2 text-sm text-text-muted dark:text-gray-400">
                        <a className="hover:text-primary transition-colors" href="#">Support Center</a>
                        <a className="hover:text-primary transition-colors" href="#">Documentation</a>
                        <a className="hover:text-primary transition-colors" href="#">API Reference</a>
                    </div>
                </div>
                <div className="flex flex-col gap-4">
                    <h4 className="font-bold text-text-main dark:text-white">Contact</h4>
                    <div className="flex flex-col gap-3 text-sm text-text-muted dark:text-gray-400">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-base">location_on</span>
                            <span>Jakarta, Indonesia</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-base">mail</span>
                            <Link to="/contact">hello@grande.co.id</Link>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-base">call</span>
                            <span>+62 21 555 0123</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="max-w-[1280px] mx-auto px-4 sm:px-10 mt-12 pt-8 border-t border-[#f5f1f0] dark:border-white/5 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-text-muted dark:text-gray-500">
                <p>© 2024 Grande Indonesia. All rights reserved.</p>
                <div className="flex gap-6">
                    <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
                    <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}
