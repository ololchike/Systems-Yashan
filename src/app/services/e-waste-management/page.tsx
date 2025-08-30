"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaRecycle, FaLeaf, FaTrashAlt, FaTruck } from "react-icons/fa";

export default function EWasteManagement() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-center mb-8"
        >
          E-waste Management
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          Utilizing the best environment friendly practices, we shall dispose
          obsolete and spoilt equipment, eliminating inconveniences for you.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg"
          >
            <FaLeaf className="text-blue-500 text-4xl mb-4" />
            <h2 className="text-3xl font-bold mb-4">Eco-Friendly Disposal</h2>
            <p className="text-gray-300">
              We adhere to the highest environmental standards for the disposal
              of your obsolete and spoilt electronic equipment, ensuring minimal
              ecological impact.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg"
          >
            <FaTruck className="text-blue-500 text-4xl mb-4" />
            <h2 className="text-3xl font-bold mb-4">
              Convenient & Compliant Service
            </h2>
            <p className="text-gray-300">
              Our e-waste management services are designed to be hassle-free and
              fully compliant with all regulations, taking the burden off your
              shoulders.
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
            Responsible E-waste Disposal
          </h2>
          <p className="text-xl mb-6">
            Ensure your electronic waste is handled responsibly and efficiently.
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-700 hover:bg-gray-200 font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
          >
            Request E-waste Services
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
