"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaWifi, FaCogs, FaTools, FaArrowUp } from "react-icons/fa";

export default function NetworkManagementSupport() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-center mb-8"
        >
          Network Management and Support
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          We do it all from configuration, resolving connectivity issues, to
          upgrading network switches, maintenance and support.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg"
          >
            <FaCogs className="text-blue-500 text-4xl mb-4" />
            <h2 className="text-3xl font-bold mb-4">
              Configuration & Troubleshooting
            </h2>
            <p className="text-gray-300">
              Our experts handle all aspects of network configuration, ensuring
              your systems are set up for optimal performance. We also provide
              rapid response and effective troubleshooting to resolve any
              connectivity issues.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg"
          >
            <FaArrowUp className="text-blue-500 text-4xl mb-4" />
            <h2 className="text-3xl font-bold mb-4">Upgrades & Maintenance</h2>
            <p className="text-gray-300">
              Stay ahead with our network upgrade services, including switches
              and other critical components. We also offer comprehensive
              maintenance plans to ensure the long-term health and efficiency of
              your network infrastructure.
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
            Ensure Seamless Network Operations
          </h2>
          <p className="text-xl mb-6">
            Let us manage your network so you can focus on your core business.
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-700 hover:bg-gray-200 font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
          >
            Get a Network Support Quote
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
