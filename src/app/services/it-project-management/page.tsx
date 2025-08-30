"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaProjectDiagram,
  FaCalendarCheck,
  FaTasks,
  FaCogs,
} from "react-icons/fa";

export default function ITProjectManagement() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-center mb-8"
        >
          IT Project Planning and Management
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          This can be setting up a time attendance system, payroll system or
          even setting up standardized configurations among other projects.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg"
          >
            <FaCalendarCheck className="text-blue-500 text-4xl mb-4" />
            <h2 className="text-3xl font-bold mb-4">Strategic Planning</h2>
            <p className="text-gray-300">
              We provide end-to-end IT project planning, from initial concept
              and feasibility studies to detailed roadmaps and resource
              allocation, ensuring your projects are set for success.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg"
          >
            <FaTasks className="text-blue-500 text-4xl mb-4" />
            <h2 className="text-3xl font-bold mb-4">Efficient Execution</h2>
            <p className="text-gray-300">
              Our project management expertise ensures efficient execution,
              timely delivery, and adherence to budget. We manage all project
              phases, including implementation of systems like time attendance,
              payroll, and standardized configurations.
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
            Achieve Your IT Project Goals
          </h2>
          <p className="text-xl mb-6">
            Partner with us for seamless IT project planning and management.
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-700 hover:bg-gray-200 font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
          >
            Discuss Your Project
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
