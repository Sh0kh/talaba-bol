import { Button } from "@material-tailwind/react";
import { useEffect } from "react";

export default function Hero() {
    useEffect(() => {
        const initAOS = async () => {
            const AOS = (await import('aos')).default;
            AOS.init({
                duration: 1000,
                easing: 'ease-out-cubic',
                once: true
            });
        };
        initAOS();
    }, []);

    return (
        <section className="min-h-screen bg-white flex items-center justify-center relative overflow-hidden">

            {/* Minimal Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white"></div>

            {/* Single Accent Shape */}
            <div className="absolute top-20 right-20 w-64 h-64 bg-blue-100 rounded-full opacity-40 blur-3xl"
                data-aos="fade-in"
                data-aos-delay="200"></div>

            <div className="container mx-auto px-4 text-center relative z-10">

                {/* Elegant Title */}
                <h1
                    className="text-5xl md:text-7xl lg:text-8xl font-light text-gray-900 mb-8 tracking-tighter"
                    data-aos="fade-up"
                >
                    <span className="block">O'qishni</span>
                    <span
                        className="block font-medium text-[#0A6DAE] mt-2"
                        data-aos="fade-up"
                        data-aos-delay="200"
                    >
                        Boshlang
                    </span>
                </h1>

                {/* Simple Text */}
                <p
                    className="text-lg md:text-xl text-gray-600 mb-12 max-w-md mx-auto leading-relaxed"
                    data-aos="fade-up"
                    data-aos-delay="400"
                >
                    Yangi bilimlar va imkoniyatlar dunyosiga qadam qo'ying
                </p>

                {/* Single CTA Button */}
                <div data-aos="fade-up" data-aos-delay="600">
                    <Button
                        size="lg"
                        className="bg-[#0A6DAE] text-white px-12 py-4 rounded-full font-medium text-lg shadow-lg hover:shadow-xl hover:bg-blue-700 transform hover:scale-105 transition-all duration-300"
                    >
                        Boshlash →
                    </Button>
                </div>

            </div>

        </section>
    );
}