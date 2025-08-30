"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function CloudSecurityBlogPost() {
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
          Securing Your Cloud: Best Practices for SMBs
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl text-center text-gray-300 mb-8"
        >
          By AIzaSyAoKkJRZidtFSyIvVWzOe-rxbHJSD8LBxM Team on August 15, 2025
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gray-800 rounded-lg shadow-lg overflow-hidden mb-12"
        >
          <Image
            src="/blog-cloud.jpg"
            alt="Securing Your Cloud: Best Practices for SMBs"
            width={1200}
            height={600}
            className="w-full h-96 object-cover"
          />
          <div className="p-8">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Cloud computing offers unparalleled flexibility and scalability
              for small and medium-sized businesses (SMBs). However, with great
              power comes great responsibility, especially when it comes to
              security. Protecting your data and applications in the cloud is
              paramount to maintaining business continuity and customer trust.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Implementing robust cloud security involves a multi-faceted
              approach. This includes strong access controls, regular security
              audits, data encryption, and a clear understanding of the shared
              responsibility model between you and your cloud provider.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              At AIzaSyAoKkJRZidtFSyIvVWzOe-rxbHJSD8LBxM, we specialize in
              helping SMBs navigate the complexities of cloud security. Our
              services range from cloud migration with security in mind to
              ongoing infrastructure management and compliance adherence,
              ensuring your cloud environment is fortified against threats.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Don&apos;t let security concerns hold you back from leveraging the
              full potential of the cloud. Partner with us to build a secure and
              resilient cloud strategy for your business.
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
            Fortify Your Cloud Security
          </h2>
          <p className="text-xl mb-6">
            Get expert guidance on securing your cloud infrastructure.
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-700 hover:bg-gray-200 font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
          >
            Request a Cloud Security Assessment
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
