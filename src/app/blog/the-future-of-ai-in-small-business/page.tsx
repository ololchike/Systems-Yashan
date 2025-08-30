"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function AIBlogPost() {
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
          The Future of AI in Small Business
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl text-center text-gray-300 mb-8"
        >
          By AIzaSyAoKkJRZidtFSyIvVWzOe-rxbHJSD8LBxM Team on August 20, 2025
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gray-800 rounded-lg shadow-lg overflow-hidden mb-12"
        >
          <Image
            src="/blog-ai.jpg"
            alt="The Future of AI in Small Business"
            width={1200}
            height={600}
            className="w-full h-96 object-cover"
          />
          <div className="p-8">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Artificial intelligence is no longer a futuristic concept reserved
              for tech giants. It&apos;s rapidly becoming an accessible and
              powerful tool for small and medium-sized businesses (SMBs) looking
              to optimize operations, enhance customer experiences, and gain a
              competitive edge.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              From automating repetitive tasks to providing deep insights from
              data, AI offers a myriad of benefits. Imagine AI-powered chatbots
              handling customer inquiries 24/7, freeing up your staff to focus
              on more complex issues. Or consider predictive analytics helping
              you forecast sales trends and manage inventory more efficiently.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              At AIzaSyAoKkJRZidtFSyIvVWzOe-rxbHJSD8LBxM, we specialize in
              helping SMBs integrate AI/ML solutions tailored to their specific
              needs. Whether it&apos;s custom AI model development or machine
              learning integration, we ensure that these advanced technologies
              translate into tangible business value.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              The future of small business is intelligent, and AI is at its
              core. Don&apos;t get left behind; embrace the power of AI to
              transform your business today.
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
            Ready to Integrate AI into Your Business?
          </h2>
          <p className="text-xl mb-6">
            Contact us for a consultation on how AI can benefit your operations.
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-700 hover:bg-gray-200 font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
          >
            Get an AI Consultation
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
