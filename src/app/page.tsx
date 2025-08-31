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
            ICT enhanced.
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            In an ever growing tech world, new solutions can be hard to keep up
            with and to know which suits you best. Thats where we step in, as an
            ICT based company, we aim to offer high end services to our esteemed
            clients.
          </p>
          <Link
            href="/contact"
            className="bg-primary hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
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
                For all your hardware, software, network and security needs, we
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
              <h3 className="text-2xl font-bold mb-4">
                Network Management and Support
              </h3>
              <p className="text-gray-300 mb-6">
                We do it all from configuration, resolving connectivity issues,
                to upgrading network switches, maintenance and support.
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
              <h3 className="text-2xl font-bold mb-4">Vendor Management</h3>
              <p className="text-gray-300 mb-6">
                From selection to contract negotiation, performance monitoring
                to mitigating risks we work that for you.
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

      {/* What You Need Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mb-12"
          >
            What You Need
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gray-800 p-8 rounded-lg shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">Reduced downtime</h3>
              <p className="text-gray-300">by resolving technical issues.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gray-800 p-8 rounded-lg shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">Enhanced productivity</h3>
              <p className="text-gray-300">
                We assess for outdated software and offer recommendations to
                have it addressed, allowing you to grow on what you do best.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-gray-800 p-8 rounded-lg shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">Secure systems</h3>
              <p className="text-gray-300">that protect you from threats.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-gray-800 p-8 rounded-lg shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">
                Streamlined operations
              </h3>
              <p className="text-gray-300">
                that will save you both time and money.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="bg-gray-800 p-8 rounded-lg shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">A tech support</h3>
              <p className="text-gray-300">who doesn&apos;t let you down.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="py-20 bg-gray-800">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mb-12"
          >
            What We Offer
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gray-700 p-8 rounded-lg shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">
                IT Infrastructure Management
              </h3>
              <p className="text-gray-300">
                For all your hardware, software, network and security needs, we
                are here for you.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gray-700 p-8 rounded-lg shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">
                Network Management and Support
              </h3>
              <p className="text-gray-300">
                We do it all from configuration, resolving connectivity issues,
                to upgrading network switches, maintenance and support.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-gray-700 p-8 rounded-lg shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">Vendor Management</h3>
              <p className="text-gray-300">
                From selection to contract negotiation, performance monitoring
                to mitigating risks we work that for you.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-gray-700 p-8 rounded-lg shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">Network Security</h3>
              <p className="text-gray-300">
                A report according to the communications authority in Kenya
                during the period of July- September 2024 stated that the number
                of system threats in Kenya was 583, 696,090 and the top targeted
                systems were database servers, operating systems, remote access
                systems among others. This was attributed to outdated operating
                systems, broken access controls, among others. To address this,
                we will help you in implementing access control, patching,
                recommending antivirus solutions and performing penetration
                testing to ensure security at all times. Also assisting you to
                develop elaborate incidence reporting and response procedures in
                your organizations.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="bg-gray-700 p-8 rounded-lg shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">
                IT Project Planning and Management
              </h3>
              <p className="text-gray-300">
                This can be setting up a time attendance system, payroll system
                or even setting up standardized configurations among other
                projects.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="bg-gray-700 p-8 rounded-lg shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">E-waste Management</h3>
              <p className="text-gray-300">
                Utilizing the best environment friendly practices, we shall
                dispose obsolete and spoilt equipment, eliminating
                inconveniences for you.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="bg-gray-700 p-8 rounded-lg shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">
                Procurement of IT Equipment
              </h3>
              <p className="text-gray-300">
                We will ensure you receive best priced IT products.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 1.6 }}
              className="bg-gray-700 p-8 rounded-lg shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">IT Consultancy</h3>
              <p className="text-gray-300">
                We carry in depth knowledge, and are able to explain complex
                technical issues and advancements to you.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Knowledge Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mb-12"
          >
            Knowledge
          </motion.h2>
          <div className="flex flex-wrap justify-center gap-4 text-lg text-gray-300">
            <span className="bg-gray-700 px-4 py-2 rounded-full">ERP</span>
            <span className="bg-gray-700 px-4 py-2 rounded-full">MPLS</span>
            <span className="bg-gray-700 px-4 py-2 rounded-full">LAN</span>
            <span className="bg-gray-700 px-4 py-2 rounded-full">WAN</span>
            <span className="bg-gray-700 px-4 py-2 rounded-full">
              Firewalls
            </span>
            <span className="bg-gray-700 px-4 py-2 rounded-full">BCP</span>
            <span className="bg-gray-700 px-4 py-2 rounded-full">
              Cisco Nexus 3K, 5K, 7K, 9K
            </span>
            <span className="bg-gray-700 px-4 py-2 rounded-full">CUCM</span>
            <span className="bg-gray-700 px-4 py-2 rounded-full">SCCM</span>
            <span className="bg-gray-700 px-4 py-2 rounded-full">
              Azure OMS
            </span>
            <span className="bg-gray-700 px-4 py-2 rounded-full">SCOM</span>
            <span className="bg-gray-700 px-4 py-2 rounded-full">ATA</span>
            <span className="bg-gray-700 px-4 py-2 rounded-full">IPSec</span>
            <span className="bg-gray-700 px-4 py-2 rounded-full">
              GRE tunneling
            </span>
            <span className="bg-gray-700 px-4 py-2 rounded-full">DLP</span>
            <span className="bg-gray-700 px-4 py-2 rounded-full">TACACs</span>
            <span className="bg-gray-700 px-4 py-2 rounded-full">DNS</span>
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
      <section className="py-20 bg-primary text-center">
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
            className="bg-white text-primary hover:bg-gray-200 font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
}
