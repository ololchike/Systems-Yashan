"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaShoppingCart,
  FaDollarSign,
  FaCheckCircle,
  FaTruckLoading,
} from "react-icons/fa";

export default function Procurement() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-center mb-8"
        >
          Procurement of IT Equipment
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          We will ensure you receive best priced IT products.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg"
          >
            <FaDollarSign className="text-blue-500 text-4xl mb-4" />
            <h2 className="text-3xl font-bold mb-4">Cost-Effective Sourcing</h2>
            <p className="text-gray-300">
              Leverage our extensive network and expertise to source
              high-quality IT equipment at the most competitive prices,
              optimizing your budget.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg"
          >
            <FaCheckCircle className="text-blue-500 text-4xl mb-4" />
            <h2 className="text-3xl font-bold mb-4">
              Quality Assurance & Delivery
            </h2>
            <p className="text-gray-300">
              We ensure that all procured IT products meet your specifications
              and quality standards. Our streamlined process guarantees timely
              and reliable delivery to your doorstep.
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
            Smart IT Procurement for Your Business
          </h2>
          <p className="text-xl mb-6">
            Get the best IT equipment without the hassle.
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-700 hover:bg-gray-200 font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
          >
            Request a Procurement Quote
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
