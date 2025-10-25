import { Navbar, Typography, Button, IconButton } from "@material-tailwind/react";
import { useState, useEffect } from "react";
import Logo from "../../../Images/Logo.jpg";

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 20;
            setScrolled(isScrolled);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { name: "Biz haqimizda", href: "#about", delay: "100" },
        { name: "Xizmatlar", href: "#services", delay: "200" },
        { name: "Contact", href: "#contact", delay: "300" },
    ];

    return (
        <div className="relative">
            {/* Header Card */}
            <div
                className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 ${scrolled ? "w-10/12 max-w-4xl" : "w-11/12 max-w-6xl"
                    }`}
                data-aos="fade-down"
                data-aos-duration="800"
            >
                <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 backdrop-blur-lg overflow-hidden py-4">
                    <div className="container mx-auto px-6">
                        <div className="flex items-center justify-between">

                            {/* Logo Section */}
                            <div className="flex items-center gap-3">
                                <img
                                    src={Logo}
                                    alt="Logo"
                                    className=" h-12 object-cover transition-all duration-500"
                                    data-aos="zoom-in"
                                    data-aos-delay="100"
                                />
                            </div>

                            {/* Desktop Navigation */}
                            <div className="hidden lg:flex items-center gap-8">
                                {navItems.map((item, index) => (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        className="text-gray-700 hover:text-[#0A6DAE] font-semibold transition-all duration-300 hover:scale-105 relative group"
                                        data-aos="fade-down"
                                        data-aos-delay={item.delay}
                                    >
                                        {item.name}
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#0A6DAE] transition-all duration-300 group-hover:w-full"></span>
                                    </a>
                                ))}
                            </div>

                            {/* Buttons */}
                            <div className="hidden lg:flex items-center gap-3">
                                <Button
                                    variant="outlined"
                                    size="md"
                                    className="border-[#0A6DAE] text-[#0A6DAE] hover:bg-[#0A6DAE] hover:text-white font-semibold transition-all duration-300 shadow-lg"
                                    data-aos="fade-left"
                                    data-aos-delay="400"
                                >
                                    Login
                                </Button>
                            </div>

                            {/* Mobile Menu Button */}
                            <IconButton
                                variant="text"
                                className="lg:hidden text-[#0A6DAE] hover:bg-blue-50"
                                onClick={() => setOpen(!open)}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            </IconButton>
                        </div>

                        {/* Mobile Menu */}
                        {open && (
                            <div className="lg:hidden mt-4 pt-4 border-t border-gray-200">
                                <div className="flex flex-col gap-4">
                                    {navItems.map((item) => (
                                        <a
                                            key={item.name}
                                            href={item.href}
                                            className="text-gray-700 hover:text-[#0A6DAE] font-semibold py-2 px-4 rounded-lg hover:bg-blue-50 transition-all duration-300"
                                            onClick={() => setOpen(false)}
                                        >
                                            {item.name}
                                        </a>
                                    ))}
                                    <div className="flex gap-3 pt-2">
                                        <Button
                                            variant="outlined"
                                            size="sm"
                                            fullWidth
                                            className="border-[#0A6DAE] text-[#0A6DAE] hover:bg-[#0A6DAE] hover:text-white"
                                        >
                                            Login
                                        </Button>
                                        <Button
                                            size="sm"
                                            fullWidth
                                            className="bg-[#0A6DAE] text-white hover:bg-blue-700"
                                        >
                                            Biz
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Spacer for fixed header */}
            <div className="h-28"></div>
        </div>
    );
}