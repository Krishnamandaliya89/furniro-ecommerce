"use client";

import Link from "next/link";

function Footer() {
    return (
        <footer className='w-full border-t border-gray-100 py-24 bg-white'>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8 mb-20">
                    {/* Brand & Address */}
                    <div className="flex flex-col gap-8">
                        <h1 className="font-extrabold text-black text-3xl tracking-tight">Furniro.</h1>
                        <p className="text-gray-400 font-bold leading-loose max-w-[240px]">
                            400 University Drive Suite 200 Coral Gables, FL 33134 USA
                        </p>
                    </div>

                    {/* Links */}
                    <div className="flex flex-col gap-10">
                        <h3 className="text-gray-400 font-extrabold uppercase tracking-widest text-sm">Links</h3>
                        <nav className="flex flex-col gap-6 font-bold text-lg text-gray-900">
                            <Link href="/" className="hover:text-[#B88E2F] transition-all w-fit">Home</Link>
                            <Link href="/shop" className="hover:text-[#B88E2F] transition-all w-fit">Shop</Link>
                            <Link href="/blog" className="hover:text-[#B88E2F] transition-all w-fit">Blog</Link>
                            <Link href="/contact" className="hover:text-[#B88E2F] transition-all w-fit">Contact</Link>
                        </nav>
                    </div>

                    {/* Help */}
                    <div className="flex flex-col gap-10">
                        <h3 className="text-gray-400 font-extrabold uppercase tracking-widest text-sm">Help</h3>
                        <nav className="flex flex-col gap-6 font-bold text-lg text-gray-900">
                            <Link href="#" className="hover:text-[#B88E2F] transition-all w-fit">Payment Options</Link>
                            <Link href="#" className="hover:text-[#B88E2F] transition-all w-fit">Returns</Link>
                            <Link href="#" className="hover:text-[#B88E2F] transition-all w-fit">Privacy Policies</Link>
                        </nav>
                    </div>

                    {/* Newsletter */}
                    <div className="flex flex-col gap-10">
                        <h3 className="text-gray-400 font-extrabold uppercase tracking-widest text-sm">Newsletter</h3>
                        <form className="flex flex-col sm:flex-row items-center gap-4 mt-2" onSubmit={(e) => e.preventDefault()}>
                            <input 
                                type="email" 
                                placeholder="Enter Your Email Address" 
                                className="w-full border-b-2 border-gray-900 outline-none pb-2 text-sm font-bold text-black placeholder:text-gray-400 focus:border-[#B88E2F] transition-colors bg-transparent"
                                required
                            />
                            <button type="submit" className="border-b-2 border-gray-900 text-sm font-extrabold text-black hover:text-[#B88E2F] hover:border-[#B88E2F] transition-all pb-2 whitespace-nowrap">
                                SUBSCRIBE
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-gray-100 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-sm text-gray-400 font-bold tracking-wide uppercase">
                        © 2024 Furniro. All rights reserved.
                    </p>
                    <div className="flex gap-8 text-sm font-bold text-gray-400">
                        <span className="cursor-pointer hover:text-black transition-colors">Instagram</span>
                        <span className="cursor-pointer hover:text-black transition-colors">Facebook</span>
                        <span className="cursor-pointer hover:text-black transition-colors">Twitter</span>
                    </div>
                </div>

            </div>
        </footer>
    );
}

export default Footer;