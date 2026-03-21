"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const collections = [
  {
    title: "Astronomia",
    description: "A cosmic complication that defies gravity.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCOchuaEYkn-fYxXZ3hlxXZvfMCNhr6-Lt2Q&s",
  },
  {
    title: "Epic X",
    description: "The evolution of the traditional skeleton watch.",
    image: "https://img.watchtime.in/images/Article/2023/August/jacob_%26_co_epic_x_india_edition_watch_169114501164ccd3338e957.png",
  },
  {
    title: "Twin Turbo",
    description: "Two triple-axis tourbillons for ultimate precision.",
    image: "https://bugatti-newsroom.imgix.net/b38a47fa-c92c-4bb1-a859-4279a5a2e86d/02_tt-furious-bugatti-la-montre-noire",
  },
  {
    title: "Opera",
    description: "A musical masterpiece on the wrist.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShW8R2A1e0j_NQggeK_9eAG5lV-FSASozLpQ&s",
  },
];

export default function CollectionsPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 gold-text tracking-tighter">
            Our Collections
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg tracking-wide">
            Explore our masterpieces of horological art, where complexity meets
            extraordinary design.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {collections.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl glass aspect-[16/10]"
            >
              <div className="absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity"
                />
              </div>
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <h3 className="text-3xl font-bold mb-2 tracking-wider group-hover:gold-text transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 group-hover:text-white transition-colors max-w-sm">
                  {item.description}
                </p>
                <div className="mt-6 w-12 h-[2px] bg-[#D4AF37] group-hover:w-full transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
