import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }) {
    return (
        <div className="bg-background-light dark:bg-background-dark text-text-main dark:text-gray-100 font-display min-h-screen flex flex-col overflow-x-hidden">
            <Header />
            <main className="flex-grow w-full max-w-[1280px] mx-auto px-4 sm:px-10 py-6 sm:py-10 flex flex-col gap-12 sm:gap-20">
                {children}
            </main>
            <Footer />
        </div>
    );
}
