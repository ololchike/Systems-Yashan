"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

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

export default function ProjectDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const projectId = parseInt(params.id);
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-900 text-white py-12 flex items-center justify-center">
        <h1 className="text-4xl font-bold">Project Not Found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <motion.button
          onClick={() => router.back()}
          className="mb-8 text-primary hover:text-primary-light flex items-center"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Portfolio
        </motion.button>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-6xl font-bold text-center mb-4"
        >
          {project.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl text-center text-gray-300 mb-8"
        >
          {project.category}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gray-800 rounded-lg shadow-lg overflow-hidden mb-12"
        >
          <Image
            src={project.image}
            alt={project.title}
            width={1200}
            height={600}
            className="w-full h-96 object-cover"
          />
          <div className="p-8">
            <h2 className="text-3xl font-bold mb-4">Project Overview</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              {project.description}
            </p>

            <h3 className="text-2xl font-bold mb-3">The Challenge</h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              {project.details.challenge}
            </p>

            <h3 className="text-2xl font-bold mb-3">Our Solution</h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              {project.details.solution}
            </p>

            <h3 className="text-2xl font-bold mb-3">Results & Impact</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              {project.details.results}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-primary p-8 rounded-lg shadow-lg text-center"
        >
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-6">
            Let&apos;s discuss how we can bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="bg-white text-primary hover:bg-gray-200 font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
          >
            Contact Us
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
