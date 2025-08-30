"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaServer, FaTools, FaShieldAlt, FaNetworkWired } from "react-icons/fa";

export default function ITInfrastructureManagement() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-center mb-8"
        >
          IT Infrastructure Management
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          For all your hardware, software, network, and security needs, we are
          here for you.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg"
          >
            <FaServer className="text-blue-500 text-4xl mb-4" />
            <h2 className="text-3xl font-bold mb-4">
              Hardware & Software Management
            </h2>
            <p className="text-gray-300">
              We manage your servers, workstations, and other hardware
              components, ensuring optimal performance and longevity. Our
              services also cover software licensing, installation, and updates
              to keep your systems secure and efficient.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg"
          >
            <FaNetworkWired className="text-blue-500 text-4xl mb-4" />
            <h2 className="text-3xl font-bold mb-4">
              Network & Connectivity Solutions
            </h2>
            <p className="text-gray-300">
              From designing robust network architectures to troubleshooting
              connectivity issues, we ensure your business stays connected. We
              handle everything from LAN/WAN setup to VPN configurations and
              wireless network optimization.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-blue-700 p-8 rounded-lg shadow-lg text-center"
        >
          <h2 className="text-3xl font-bold mb-4">
            Ready to Optimize Your IT Infrastructure?
          </h2>
          <p className="text-xl mb-6">
            Contact us today for a comprehensive assessment and a tailored
            management plan.
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-700 hover:bg-gray-200 font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
          >
            Get a Free Consultation
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
