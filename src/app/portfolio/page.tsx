"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "Secure Cloud Migration for E-commerce",
    category: "Cloud Solutions",
    image: "/portfolio-cloud.jpg",
    description:
      "Migrated a legacy e-commerce platform to a secure, scalable cloud infrastructure, resulting in improved performance and reduced operational costs.",
    details: {
      challenge:
        "Outdated infrastructure leading to frequent downtime and high maintenance costs.",
      solution:
        "Implemented a phased migration to AWS, utilizing EC2, S3, and RDS, with robust security measures.",
      results:
        "99.9% uptime, 30% reduction in infrastructure costs, and enhanced scalability for peak traffic.",
    },
  },
  {
    id: 2,
    title: "AI-Powered Fraud Detection System",
    category: "AI/ML Development",
    image: "/portfolio-ai.jpg",
    description:
      "Developed and deployed an AI-driven system to detect fraudulent transactions in real-time for a financial institution.",
    details: {
      challenge:
        "Manual fraud detection was slow and prone to human error, leading to significant losses.",
      solution:
        "Built a machine learning model using historical transaction data, integrated with existing banking systems.",
      results:
        "Reduced fraudulent transactions by 85% and accelerated detection time to milliseconds.",
    },
  },
  {
    id: 3,
    title: "Comprehensive Network Security Overhaul",
    category: "Network Security",
    image: "/portfolio-security.jpg",
    description:
      "Designed and implemented a multi-layered network security architecture for a mid-sized enterprise.",
    details: {
      challenge:
        "Vulnerable network infrastructure with a history of security breaches and compliance issues.",
      solution:
        "Deployed next-generation firewalls, intrusion detection systems, and implemented strict access controls and regular penetration testing.",
      results:
        "Achieved full compliance with industry regulations and eliminated all major security vulnerabilities.",
    },
  },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-center mb-8"
        >
          Our Portfolio
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          Explore our successful projects and see how we&apos;ve helped
          businesses like yours achieve their IT goals.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <Image
                src={project.image}
                alt={project.title}
                width={500}
                height={300}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <span className="text-primary text-sm font-semibold uppercase">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold mt-2 mb-4">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <Link
                  href={`/portfolio/${project.id}`}
                  className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-6 rounded-full text-lg transition-colors duration-300"
                >
                  View Case Study
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
