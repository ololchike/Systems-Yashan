"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaHandshake,
  FaClipboardCheck,
  FaChartLine,
  FaExclamationTriangle,
} from "react-icons/fa";

export default function VendorManagement() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-center mb-8"
        >
          Vendor Management
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          From selection to contract negotiation, performance monitoring to
          mitigating risks, we work that for you.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg"
          >
            <FaClipboardCheck className="text-blue-500 text-4xl mb-4" />
            <h2 className="text-3xl font-bold mb-4">
              Selection & Contract Negotiation
            </h2>
            <p className="text-gray-300">
              We assist in identifying the best IT vendors for your specific
              needs and expertly negotiate contracts to ensure you get the most
              favorable terms and value.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg"
          >
            <FaChartLine className="text-blue-500 text-4xl mb-4" />
            <h2 className="text-3xl font-bold mb-4">
              Performance Monitoring & Risk Mitigation
            </h2>
            <p className="text-gray-300">
              We continuously monitor vendor performance to ensure they meet
              service level agreements and mitigate potential risks,
              safeguarding your business operations.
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
            Streamline Your Vendor Relationships
          </h2>
          <p className="text-xl mb-6">
            Let us handle the complexities of vendor management, so you can
            focus on innovation.
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-700 hover:bg-gray-200 font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
          >
            Optimize Your Vendor Strategy
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
