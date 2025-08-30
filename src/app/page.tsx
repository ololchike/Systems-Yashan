"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import NewsletterSignup from "../components/NewsletterSignup";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center text-center bg-cover bg-center"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-black opacity-70"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto px-4"
        >
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Your Trusted Partner for Comprehensive IT Solutions
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            Empowering SMBs with Cutting-Edge AI, Cloud, Cybersecurity &
            Infrastructure Management.
          </p>
          <Link
            href="/contact"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
          >
            Get a Free Consultation
          </Link>
        </motion.div>
      </section>

      {/* Services Overview Section */}
      <section className="py-20 bg-gray-800">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mb-12"
          >
            Our Core Services
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Service Card 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gray-700 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <h3 className="text-2xl font-bold mb-4">
                IT Infrastructure Management
              </h3>
              <p className="text-gray-300 mb-6">
                For all your hardware, software, network, and security needs, we
                are here for you.
              </p>
              <Link
                href="/services"
                className="text-blue-400 hover:text-blue-300 font-semibold"
              >
                Learn More &gt;
              </Link>
            </motion.div>

            {/* Service Card 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gray-700 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <h3 className="text-2xl font-bold mb-4">Network Security</h3>
              <p className="text-gray-300 mb-6">
                Protect your business from evolving threats with our
                comprehensive cybersecurity solutions.
              </p>
              <Link
                href="/services"
                className="text-blue-400 hover:text-blue-300 font-semibold"
              >
                Learn More &gt;
              </Link>
            </motion.div>

            {/* Service Card 3 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-gray-700 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <h3 className="text-2xl font-bold mb-4">IT Consultancy</h3>
              <p className="text-gray-300 mb-6">
                Leverage our in-depth knowledge to navigate complex technical
                issues and advancements.
              </p>
              <Link
                href="/services"
                className="text-blue-400 hover:text-blue-300 font-semibold"
              >
                Learn More &gt;
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mb-12"
          >
            Why Choose Us?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {/* Feature 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gray-800 p-8 rounded-lg shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">Expert Team</h3>
              <p className="text-gray-300">
                Our team comprises highly skilled professionals with extensive
                experience in AI, Cloud, and Cybersecurity.
              </p>
            </motion.div>
            {/* Feature 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gray-800 p-8 rounded-lg shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">Tailored Solutions</h3>
              <p className="text-gray-300">
                We provide customized IT solutions that perfectly align with
                your business goals and challenges.
              </p>
            </motion.div>
            {/* Feature 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-gray-800 p-8 rounded-lg shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">Proactive Support</h3>
              <p className="text-gray-300">
                Benefit from our proactive monitoring and support, ensuring your
                systems run smoothly 24/7.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup Section */}
      <section className="py-20 bg-gray-800">
        <div className="container mx-auto px-4">
          <NewsletterSignup />
        </div>
      </section>

      {/* Call to Action / Lead Capture */}
      <section className="py-20 bg-blue-700 text-center">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mb-6"
          >
            Ready to Transform Your Business?
          </motion.h2>
          <p className="text-xl mb-8">
            Contact us today for a free consultation and discover how we can
            help you achieve your IT goals.
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-700 hover:bg-gray-200 font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
}
