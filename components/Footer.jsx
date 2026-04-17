export default function Footer() {
  return (
    <footer className="bg-[#0A3D91] text-white px-6 lg:px-16 py-10 mt-10">
      <div className="grid md:grid-cols-3 gap-8">
        
        {/* Company */}
        <div>
          <h2 className="text-2xl font-bold mb-4">HLS</h2>
          <p className="text-sm text-gray-200">
            Empowering global businesses with consulting, compliance,
            and expansion strategies.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-200">
            <li>About Us</li>
            <li>Solutions</li>
            <li>Resources</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <p className="text-sm text-gray-200">
            support@hlsglobal.com
          </p>
          <p className="text-sm text-gray-200">+91 98765 43210</p>
        </div>
      </div>

      <div className="border-t border-white/20 mt-8 pt-4 text-center text-sm text-gray-300">
        © 2026 Priya Kumari. All rights reserved.
      </div>
    </footer>
  );
}