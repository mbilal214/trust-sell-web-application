"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import defaultAds from "../../data/defaultAds";

export type Ad = {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  category: string;
  image: string;
};

const TopPicks = () => {
  const router = useRouter();
  const [topPicks, setTopPicks] = useState<Ad[]>([]);
  const [visibleCount, setVisibleCount] = useState(4);
  const [storedAds, setStoredAds] = useState<Ad[]>([]); // store localStorage ads safely

  const getRandomAds = (count: number, ads: Ad[]) => {
    const shuffled = [...ads].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  // Read localStorage only on client and store in state
  useEffect(() => {
    if (typeof window === "undefined") return;

    let parsed: Ad[] = [];
    try {
      const raw = localStorage.getItem("ads") || "[]";
      parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) parsed = [];
    } catch {
      parsed = [];
    }
    setStoredAds(parsed);

    const allAds = [...parsed, ...defaultAds];
    setTopPicks(getRandomAds(visibleCount, allAds));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once on mount

  const handleViewMore = () => {
    const newCount = visibleCount + 4;
    // use storedAds from state (already read on mount)
    const allAds = [...storedAds, ...defaultAds];
    setTopPicks(getRandomAds(newCount, allAds));
    setVisibleCount(newCount);
  };

  const handleAdClick = (ad: Ad) => {
    router.push(`/ad-details/${ad.id}`);
  };

  // Use storedAds state instead of reading localStorage during render
  const totalAdsCount = storedAds.length + defaultAds.length;

  return (
    <section className="w-full py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-16">
        <h2 className="text-2xl md:text-3xl font-bold text-teal-800 mb-6 text-left">
          Top picks
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {topPicks.map((item) => (
            <div
              key={item.id}
              className="border rounded shadow-sm transform transition duration-300 hover:shadow-lg hover:scale-105 hover:-translate-y-1 cursor-pointer"
              onClick={() => handleAdClick(item)}
            >
              <div className="relative w-full h-44 md:h-48">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover rounded-t"
                />
              </div>

              <div className="p-3 space-y-1">
                <p className="text-black font-bold">
                  Rs {item.price.toLocaleString()}
                </p>
                <p className="text-gray-800 font-medium">{item.title}</p>
                <p className="text-gray-500 text-sm">{item.location}</p>
                <p className="text-gray-400 text-sm">Top pick</p>
              </div>
            </div>
          ))}
        </div>

        {visibleCount < totalAdsCount && (
          <div className="mt-6 text-center">
            <button
              onClick={handleViewMore}
              className="text-blue-700 font-semibold border border-blue-700 px-5 py-2 rounded hover:bg-blue-100 transition"
            >
              View more
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default TopPicks;
