"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaLightbulb,
  FaChalkboardTeacher,
  FaChartLine,
  FaLaptopCode,
} from "react-icons/fa";

export default function ITConsultancy() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-center mb-8"
        >
          IT Consultancy
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          We carry in-depth knowledge, and are able to explain complex technical
          issues and advancements to you.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg"
          >
            <FaChalkboardTeacher className="text-blue-500 text-4xl mb-4" />
            <h2 className="text-3xl font-bold mb-4">Expert Guidance</h2>
            <p className="text-gray-300">
              Our seasoned IT consultants provide expert guidance on a wide
              range of technical issues, helping you make informed decisions for
              your business.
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
            <h2 className="text-3xl font-bold mb-4">Strategic IT Planning</h2>
            <p className="text-gray-300">
              We assist in developing and implementing strategic IT plans that
              align with your business objectives, ensuring you leverage
              technology for growth and efficiency.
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
            Unlock Your Business&apos;s Full Potential
          </h2>
          <p className="text-xl mb-6">
            Get expert IT advice tailored to your unique business needs.
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-700 hover:bg-gray-200 font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
          >
            Schedule a Consultation
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
