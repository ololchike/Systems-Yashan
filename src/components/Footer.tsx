import Link from "next/link";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-primary text-xl font-bold mb-4">
              Systems Yashan
            </h3>
            <p className="text-gray-400">
              Your trusted partner for comprehensive IT Solutions: AI, Cloud,
              Cybersecurity & Infrastructure Management.
            </p>
          </div>
          <div>
            <h3 className="text-white text-xl font-bold mb-4">Quick Links</h3>
            <ul>
              <li className="mb-2">
                <Link
                  href="/"
                  className="hover:text-primary transition-colors duration-300"
                >
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  href="/services"
                  className="hover:text-primary transition-colors duration-300"
                >
                  Services
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  href="/about"
                  className="hover:text-primary transition-colors duration-300"
                >
                  About Us
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  href="/portfolio"
                  className="hover:text-primary transition-colors duration-300"
                >
                  Portfolio
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  href="/blog"
                  className="hover:text-primary transition-colors duration-300"
                >
                  Blog
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  href="/contact"
                  className="hover:text-primary transition-colors duration-300"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-xl font-bold mb-4">
              Connect With Us
            </h3>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/SystemsYashan"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors duration-300"
              >
                <FaFacebook size={24} />
              </a>
              {/* Add other social media links if available */}
            </div>
            <p className="text-gray-400 mt-4">
              Drop us an email: info@systems-yashan.com (example email)
            </p>
            <p className="text-gray-400">
              We are just a call away: +254 11 0684383
            </p>
            <p className="text-gray-400 mt-4">
              &copy; {new Date().getFullYear()} Systems Yashan. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
