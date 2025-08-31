"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaServer,
  FaWifi,
  FaHandshake,
  FaShieldAlt,
  FaProjectDiagram,
  FaRecycle,
  FaShoppingCart,
  FaLightbulb,
} from "react-icons/fa";

const services = [
  {
    name: "IT Infrastructure Management",
    icon: FaServer,
    description:
      "For all your hardware, software, network, and security needs, we are here for you.",
    link: "/services/it-infrastructure-management",
  },
  {
    name: "Network Management and Support",
    icon: FaWifi,
    description:
      "We do it all from configuration, resolving connectivity issues, to upgrading network switches, maintenance and support.",
    link: "/services/network-management-support",
  },
  {
    name: "Vendor Management",
    icon: FaHandshake,
    description:
      "From selection to contract negotiation, performance monitoring to mitigating risks we work that for you.",
    link: "/services/vendor-management",
  },
  {
    name: "Network Security",
    icon: FaShieldAlt,
    description:
      "Protect your business from evolving threats with our comprehensive cybersecurity solutions.",
    link: "/services/network-security",
  },
  {
    name: "IT Project Planning and Management",
    icon: FaProjectDiagram,
    description:
      "This can be setting up a time attendance system, payroll system or even setting up standardized configurations among other projects.",
    link: "/services/it-project-management",
  },
  {
    name: "E-waste Management",
    icon: FaRecycle,
    description:
      "Utilizing the best environment friendly practices, we shall dispose obsolete and spoilt equipment, eliminating inconveniences for you.",
    link: "/services/e-waste-management",
  },
  {
    name: "Procurement of IT Equipment",
    icon: FaShoppingCart,
    description: "We will ensure you receive best priced IT products.",
    link: "/services/procurement",
  },
  {
    name: "IT Consultancy",
    icon: FaLightbulb,
    description:
      "We carry in-depth knowledge, and are able to explain complex technical issues and advancements to you.",
    link: "/services/it-consultancy",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-center mb-12"
        >
          Our Services
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center"
            >
              <service.icon className="text-primary text-5xl mb-6" />
              <h2 className="text-3xl font-bold mb-4">{service.name}</h2>
              <p className="text-gray-300 mb-6 flex-grow">
                {service.description}
              </p>
              <Link
                href={service.link}
                className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-6 rounded-full text-lg transition-colors duration-300"
              >
                Learn More
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
