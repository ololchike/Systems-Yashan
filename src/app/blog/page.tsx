"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const blogPosts = [
  {
    id: 1,
    title: "The Future of AI in Small Business",
    date: "August 20, 2025",
    author: "AIzaSyAoKkJRZidtFSyIvVWzOe-rxbHJSD8LBxM Team",
    image: "/blog-ai.jpg",
    excerpt:
      "Explore how artificial intelligence is revolutionizing small business operations, from automation to data analytics.",
    link: "/blog/the-future-of-ai-in-small-business",
  },
  {
    id: 2,
    title: "Securing Your Cloud: Best Practices for SMBs",
    date: "August 15, 2025",
    author: "AIzaSyAoKkJRZidtFSyIvVWzOe-rxbHJSD8LBxM Team",
    image: "/blog-cloud.jpg",
    excerpt:
      "A comprehensive guide to implementing robust security measures for your cloud infrastructure.",
    link: "/blog/securing-your-cloud-best-practices-for-smbs",
  },
  {
    id: 3,
    title: "Cybersecurity Threats in Kenya: A 2024 Report Analysis",
    date: "August 10, 2025",
    author: "AIzaSyAoKkJRZidtFSyIvVWzOe-rxbHJSD8LBxM Team",
    image: "/blog-cybersecurity.jpg",
    excerpt:
      "An in-depth look at the latest cybersecurity threats affecting businesses in Kenya and how to protect yourself.",
    link: "/blog/cybersecurity-threats-in-kenya-2024-report-analysis",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-center mb-8"
        >
          Our Blog & Resources
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          Stay informed with our latest insights, articles, and resources on AI,
          Cloud, Cybersecurity, and IT solutions.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <Image
                src={post.image}
                alt={post.title}
                width={500}
                height={300}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold mt-2 mb-2">{post.title}</h3>
                <p className="text-gray-400 text-sm mb-4">
                  By {post.author} on {post.date}
                </p>
                <p className="text-gray-300 mb-4">{post.excerpt}</p>
                <Link
                  href={post.link}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-full text-lg transition-colors duration-300"
                >
                  Read More
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
