"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function CybersecurityBlogPost() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <motion.button
          onClick={() => router.back()}
          className="mb-8 text-blue-400 hover:text-blue-300 flex items-center"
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
          Back to Blog
        </motion.button>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-6xl font-bold text-center mb-4"
        >
          Cybersecurity Threats in Kenya: A 2024 Report Analysis
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl text-center text-gray-300 mb-8"
        >
          By AIzaSyAoKkJRZidtFSyIvVWzOe-rxbHJSD8LBxM Team on August 10, 2025
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gray-800 rounded-lg shadow-lg overflow-hidden mb-12"
        >
          <Image
            src="/blog-cybersecurity.jpg"
            alt="Cybersecurity Threats in Kenya: A 2024 Report Analysis"
            width={1200}
            height={600}
            className="w-full h-96 object-cover"
          />
          <div className="p-8">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              A recent report by the Communications Authority in Kenya
              (July-September 2024) revealed a staggering 583,696,090 system
              threats. This highlights a critical need for robust cybersecurity
              measures, especially for small and medium-sized businesses (SMBs)
              who are often prime targets.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              The report indicated that database servers, operating systems, and
              remote access systems were among the top targeted systems. The
              primary culprits behind these vulnerabilities were identified as
              outdated operating systems and broken access controls.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              At AIzaSyAoKkJRZidtFSyIvVWzOe-rxbHJSD8LBxM, we offer comprehensive
              cybersecurity solutions to address these challenges. Our services
              include implementing stringent access controls, ensuring timely
              patching of systems, recommending and deploying effective
              antivirus solutions, and performing regular penetration testing to
              proactively identify and mitigate vulnerabilities.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Furthermore, we assist organizations in developing elaborate
              incident reporting and response procedures, empowering them to
              effectively manage and recover from security incidents. Don't wait
              for a breach to act; secure your business today.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-blue-700 p-8 rounded-lg shadow-lg text-center"
        >
          <h2 className="text-3xl font-bold mb-4">
            Protect Your Business from Cyber Threats
          </h2>
          <p className="text-xl mb-6">
            Get a comprehensive security assessment and fortify your defenses.
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-700 hover:bg-gray-200 font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
          >
            Request a Security Audit
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
