"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaShieldAlt, FaBug, FaLock, FaFileAlt } from "react-icons/fa";

export default function NetworkSecurity() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-center mb-8"
        >
          Network Security
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          A report according to the Communications Authority in Kenya during the
          period of July-September 2024 stated that the number of system threats
          in Kenya was 583,696,090 and the top targeted systems were database
          servers, operating systems, remote access systems among others. This
          was attributed to outdated operating systems, broken access controls,
          among others.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg"
          >
            <FaLock className="text-blue-500 text-4xl mb-4" />
            <h2 className="text-3xl font-bold mb-4">
              Proactive Threat Mitigation
            </h2>
            <p className="text-gray-300">
              We help you implement robust access controls, perform timely
              patching, and recommend cutting-edge antivirus solutions to ensure
              your systems are secure at all times.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg"
          >
            <FaBug className="text-blue-500 text-4xl mb-4" />
            <h2 className="text-3xl font-bold mb-4">
              Vulnerability Assessment & Response
            </h2>
            <p className="text-gray-300">
              Our services include comprehensive penetration testing to identify
              vulnerabilities before malicious actors do. We also assist in
              developing elaborate incident reporting and response procedures
              for your organization.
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
            Secure Your Digital Assets
          </h2>
          <p className="text-xl mb-6">
            Don&apos;t become another statistic. Protect your business with our
            expert network security services.
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-700 hover:bg-gray-200 font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
          >
            Schedule a Security Audit
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
