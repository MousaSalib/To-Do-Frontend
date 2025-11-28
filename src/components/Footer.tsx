import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full border-t bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center">
        {/* Left Section */}
        <p className="text-sm opacity-80">
          © {new Date().getFullYear()} MyWebsite. All rights reserved.
        </p>

        {/* Right Section - Social Icons */}
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" aria-label="Facebook" className="hover:text-blue-400 transition-colors">
            <Facebook size={20} />
          </a>
          <a href="#" aria-label="Twitter" className="hover:text-blue-400 transition-colors">
            <Twitter size={20} />
          </a>
          <a href="#" aria-label="Instagram" className="hover:text-blue-400 transition-colors">
            <Instagram size={20} />
          </a>
          <a href="#" aria-label="LinkedIn" className="hover:text-blue-400 transition-colors">
            <Linkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
