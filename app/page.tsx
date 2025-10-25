"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {Navbar} from "@/components/Navbar";

export default function Hero() {
  return (
    <div className="relative">
      {/* NAVBAR */}
   
     
      <section className="min-h-screen relative pt-32">
        {/* ---------- LARGE SCREEN DESIGN (2xl only) ---------- */}
        <div className="hidden lg:flex">
        <Navbar />
            <div className="w-1/3 h-220 bg-[#E3A857] -mt-36 -ml-12">
              {/* Hero Image or content */}
              
            </div>
            
            <Image
              src="/hero.png" 
              alt="this is the hero women"
              width={800}
              height={600}
              className="object-cover ml-54 -mt-20"
            />
            

            <div className="absolute top-42 w-100 h-180 z-50 bg-white flex items-center justify-center ml-44 text-center rounded-4xl">
              
              <div className="absolute top-6 w-120 h-166 z-50 bg-white border border-8 border-[#E3A857] flex flex-col gap-4 p-8 items-center justify-center ml-28 text-center rounded-4xl">
                <h1 className="text-8xl text-[#3695AB] -mt-42 text-bold">Awat</h1><br></br>
                <p className="text-xl text-[#0F545C] flex flex-col gap-4">
                Empowering Women, Inspiring Change.
                <span className="text-2xl text-bold">Join the Movement!</span>
                We create opportunities for growth and innovation, connecting talent with purpose.


                </p>
                <div className="flex gap-8 mt-12">
                <button className="mt-4 px-8 py-3 bg-[#E3A857] text-white text-bold rounded-full hover:bg-orange-400 transition duration-300"> Get Started</button>
                <button className="mt-4 px-8 py-3 bg-white text-[#3695AB] border border-orange-300 rounded-full hover:bg-gray-100 transition duration-300"> Learn More</button>
                </div>
              
            </div>
            </div>
        </div>


        {/* ---------- SMALL / MEDIUM SCREEN DESIGN (laptop/tablet/phone) ---------- */}
        <div className="flex lg:hidden">
          <p>hello my name is dora</p>
        </div>

      </section>
    </div>
  );
}
