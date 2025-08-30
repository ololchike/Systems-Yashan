"use client";

import { motion } from "framer-motion";
import {
  FaUsers,
  FaLightbulb,
  FaHandshake,
  FaCode,
  FaCloud,
  FaShieldAlt,
} from "react-icons/fa";

const expertiseAreas = [
  "ERP",
  "MPLS",
  "LAN",
  "WAN",
  "Firewalls",
  "BCP",
  "Cisco Nexus 3K, 5K, 7K, 9K",
  "CUCM",
  "SCCM",
  "Azure OMS",
  "SCOM",
  "ATA",
  "IPSec",
  "GRE tunneling",
  "DLP",
  "TACACs",
  "DNS",
];

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-center mb-8"
        >
          About Us
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          Your trusted partner for comprehensive IT Solutions. We empower small
          to medium-sized businesses with cutting-edge technology and expert
          support.
        </motion.p>

        {/* Our Story Section */}
        <section className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center mb-8"
          >
            Our Story & Mission
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg max-w-4xl mx-auto"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              Founded with a vision to bridge the technology gap for small and
              medium-sized businesses, AIzaSyAoKkJRZidtFSyIvVWzOe-rxbHJSD8LBxM
              has grown into a leading IT solutions provider. Our mission is to
              deliver innovative, reliable, and secure IT services that drive
              efficiency, foster growth, and provide a competitive edge to our
              clients. We believe that every business, regardless of its size,
              deserves access to world-class technology and expert support.
            </p>
          </motion.div>
        </section>

        {/* Our Values Section */}
        <section className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center mb-8"
          >
            Our Values
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gray-800 p-8 rounded-lg shadow-lg text-center"
            >
              <FaLightbulb className="text-blue-500 text-5xl mb-4 mx-auto" />
              <h3 className="text-2xl font-bold mb-2">Innovation</h3>
              <p className="text-gray-300">
                Continuously seeking new and better ways to solve challenges and
                deliver value.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gray-800 p-8 rounded-lg shadow-lg text-center"
            >
              <FaHandshake className="text-blue-500 text-5xl mb-4 mx-auto" />
              <h3 className="text-2xl font-bold mb-2">Integrity</h3>
              <p className="text-gray-300">
                Operating with honesty, transparency, and the highest ethical
                standards.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-gray-800 p-8 rounded-lg shadow-lg text-center"
            >
              <FaUsers className="text-blue-500 text-5xl mb-4 mx-auto" />
              <h3 className="text-2xl font-bold mb-2">Client Focus</h3>
              <p className="text-gray-300">
                Putting our clients&apos; needs first and building lasting
                partnerships.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Our Expertise Section */}
        <section>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center mb-8"
          >
            Our Expertise
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-800 p-8 rounded-lg shadow-lg max-w-5xl mx-auto"
          >
            <div className="flex flex-wrap justify-center gap-4">
              {expertiseAreas.map((area, index) => (
                <motion.span
                  key={area}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-full text-lg font-semibold"
                >
                  {area}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
