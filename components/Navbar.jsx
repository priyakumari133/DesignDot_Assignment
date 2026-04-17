import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 lg:px-16 py-5 bg-white sticky top-0 z-50 shadow-sm">
      {/* Left Logo */}
      <Image
        src="/images/demoicon.png"
        width={50}
        height={50}
        alt="Demo Icon Logo"
        className="cursor-pointer hover:opacity-80 transition duration-300"
      />

      {/* Center Menu */}
      <ul className="hidden lg:flex gap-10 text-xs font-semibold text-gray-600 uppercase tracking-wider">
        <li className="cursor-pointer hover:text-blue-700 transition duration-300">Who We Serve</li>
        <li className="cursor-pointer hover:text-blue-700 transition duration-300">Solutions</li>
        <li className="cursor-pointer hover:text-blue-700 transition duration-300">Resources</li>
        <li className="cursor-pointer hover:text-blue-700 transition duration-300">About Us</li>
        <li className="cursor-pointer hover:text-blue-700 transition duration-300">Contact Us</li>
      </ul>

      {/* Right Side */}
      <div className="flex gap-6 items-center text-xs font-semibold">
        
        <span className="cursor-pointer text-gray-600 hover:text-blue-700 transition duration-300">IND</span>
        <span className="cursor-pointer text-gray-600 hover:text-blue-700 transition duration-300">ENGLISH</span>
      </div>
    </nav>
  );
}