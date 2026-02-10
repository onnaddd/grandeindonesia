import { Link } from 'react-router-dom';

export default function FeaturedProducts() {
    const products = [
        {
            title: "Smart Industrial Controller Pro",
            category: "Automation Systems",
            price: "Rp 15.000.000",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoEa0uW9-CaPrmYYgnTYHGoQrIS7kk4wAJjLrAan3wWTuc6bo3QlXpFKHeTrvDzH9LJmqg3CyP9MCQ0OuTJJezu7iz1-K6_NxnBGTZW6rbbM8d2ju0QJWLSSQX2HwLJDkrKndFMA2A0HBXXJQ4cBxpAlUgUnZ4MKK1jQYZUA6naxQ9tQUTbA224qy_1cBgHAncwrUEVNWi1-mdSyzJ1gOHN59pzS9WjmidmOwYcdb4mw223XT0eDiNwAaBa1TVyFnr5gtPQiB_vgQ"
        },
        {
            title: "Enterprise Safety Gear Set",
            category: "Safety Equipment",
            price: "Rp 2.500.000",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEsWJIcs9_5DziF8v_A1_YyRpokhlArghEKEIHO8zfsJpJhOih0OSZFZmt8DRovAXaREPbNfJJlD0P1ZC_Oi1dtq03s7fGJtcdDDFrfgg3tw4i5H1I3J7r-89tGxKuYmflMbDS2aqAkwCoj4ZOay9pn7Uce6Jhz0_M30w8yU6YEkiR-cQ3hjXsPi4rVbQa8SzXoNQ_5QfazxIuAvvIwBRxaPrX9I9pWw_TF5XQVQyWyI6hp5Vo-DYURG6QEaxQYV-1TO3h9rYkY2s"
        },
        {
            title: "ErgoChair Elite V2",
            category: "Office Furniture",
            price: "Rp 4.200.000",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNzVgaNsSGD1Y99GVyzP8enRJJNFrmhkpQ7rz1cLSswN3J-IyQgbAIr7rn-IKKbF98N75J55nMsgyBljYySNT_uRFEG1MKC1rhxdzZTwm4UdcoC9w7tI9W50xY9Bj_1KBd0ymlzWZaVryYfJpziBH84nkrog2vdzgkLsFXytshqgwIfXjoNdadGtOeH5QXX-K9LZQekfWgnOqXob1-YqN_E-Q7cJN8tMilHH3GxsJguKQYkRopRwZvHrW6TojEsj2djLWrql6m3z4"
        },
        {
            title: "Data Center Server Rack Unit",
            category: "IT Infrastructure",
            price: "Rp 25.000.000",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5uZOKRmKVModUIx5nv1x7oSR-5H9ceWwIgR8ZL6s-svokadMG8IO2rMNnGg49tf7RlQkfZ5SXYdwOFS8PwiT837okztSpHTuK1WRA1l0mSmfC3EYaylNqRD2iC6sCA8ypvqX6siLcqLjlI-mIbHXrkv-DT8sjVvO0HkSuN6KhYG8s7fBpyzmkdWf0Rwt6C_yJPR3XJPUwn1I9-Mk_STk8Cgh4-LLjqpp3bgFcKlBMxMb4DPcxSHMJC5fI5WngHe8LdPaRqL2qzEs"
        }
    ];

    return (
        <section className="flex flex-col gap-10 pb-10">
            <div className="flex flex-row justify-between items-end gap-4">
                <div className="flex flex-col gap-2">
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-main dark:text-white">Featured Products</h2>
                    <p className="text-text-muted dark:text-gray-400 text-lg hidden sm:block">Explore our most popular solutions.</p>
                </div>
                <Link className="text-primary font-bold hover:text-primary/80 flex items-center gap-1 transition-colors" to="/products">
                    View All <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
                </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product, index) => (
                    <Link key={index} to={`/products/${index + 1}`} className="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-white/5 border border-[#e7deda] dark:border-white/10 hover:shadow-lg transition-all">
                        <div className="h-48 w-full bg-gray-100 dark:bg-gray-800 relative overflow-hidden">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                style={{ backgroundImage: `url('${product.image}')` }}
                            ></div>
                            <div className="absolute top-3 right-3 bg-white dark:bg-black/60 rounded-full p-1.5 shadow-sm cursor-pointer hover:text-primary transition-colors">
                                <span className="material-symbols-outlined text-base">favorite</span>
                            </div>
                        </div>
                        <div className="p-5 flex flex-col flex-1 gap-3">
                            <div className="flex-1">
                                <h3 className="font-bold text-lg text-text-main dark:text-white line-clamp-2">{product.title}</h3>
                                <p className="text-sm text-text-muted dark:text-gray-400 mt-1">{product.category}</p>
                            </div>
                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-secondary font-bold text-lg">{product.price}</span>
                                <button className="bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-lg p-2 transition-colors">
                                    <span className="material-symbols-outlined">add_shopping_cart</span>
                                </button>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
