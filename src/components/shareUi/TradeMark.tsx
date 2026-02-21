// components/Footer.tsx
'use client';

import Link from 'next/link';
import React from 'react';

const TradeMark = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white mb-16 md:mb-0 ">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-2 md:gap-4">
          {/* Copyright Text */}
          <div className="text-center ml-5 md:text-left">
            <p className="text-xs md:text-base text-gray-300">
              ©{currentYear} Mustaqbal Zamzam | All Rights Reserved.
            </p>
          </div>

          {/* Developer Credit */}
          <div className="flex items-center gap-2">
            <p className="text-sm md:text-base text-gray-300">
              Developed by
            </p>
            <Link href={"https://www.sbit.com.bd/"} target='_blank' className="text-yellow-400 font-semibold text-sm md:text-base">
              SKILL BASED IT - SBIT
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default TradeMark;