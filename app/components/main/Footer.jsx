import React from "react";
import { FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="w-full mt-24 border-t border-white/10 bg-white/5 backdrop-blur-md text-white py-12 px-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Brand */}
                <div>
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-lime-400 bg-clip-text text-transparent">
                        Noprox
                    </h3>
                    <p className="text-sm text-white/60 mt-2">
                        Empowering creators with next-gen AI tools to build, grow, and scale faster.
                    </p>
                </div>

                <div className="flex justify-between md:justify-center gap-16 items-center">
                    {/* Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-3">Product</h4>
                        <ul className="flex flex-col gap-2 text-white/70 text-sm">
                            <li className="hover:text-white cursor-pointer">Features</li>
                            <li className="hover:text-white cursor-pointer">Pricing</li>
                            <li className="hover:text-white cursor-pointer">Integrations</li>
                            <li className="hover:text-white cursor-pointer">Updates</li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-lg font-semibold mb-3">Company</h4>
                        <ul className="flex flex-col gap-2 text-white/70 text-sm">
                            <li className="hover:text-white cursor-pointer">About</li>
                            <li className="hover:text-white cursor-pointer">Careers</li>
                            <li className="hover:text-white cursor-pointer">Blog</li>
                            <li className="hover:text-white cursor-pointer">Contact</li>
                        </ul>
                    </div>

                </div>
                {/* Socials */}
                <div>
                    <h4 className="text-lg font-semibold mb-3">Follow Us</h4>
                    <div className="flex gap-4 mt-2">
                        <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-gradient-to-r from-green-400 to-lime-400 hover:text-black transition">
                            <FaTwitter size={18} />
                        </a>
                        <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-gradient-to-r from-green-400 to-lime-400 hover:text-black transition">
                            <FaGithub size={18} />
                        </a>
                        <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-gradient-to-r from-green-400 to-lime-400 hover:text-black transition">
                            <FaLinkedin size={18} />
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom line */}
            <div className="mt-10 border-t border-white/10 pt-6 text-center text-white/50 text-sm">
                © {new Date().getFullYear()} Noprox. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
