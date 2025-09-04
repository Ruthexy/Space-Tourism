import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <section
      className="
        min-h-screen w-full text-white 
        bg-[url('/assets/home/background-home-mobile.jpg')] 
        sm:bg-[url('/assets/home/background-home-tablet.jpg')] 
        lg:bg-[url('/assets/home/background-home-desktop.jpg')] 
        bg-cover bg-center bg-no-repeat
      "
    >
      <div
        className="
          container mx-auto 
          px-6 md:px-12 
          py-24 sm:py-32 lg:py-40 
          flex flex-col lg:flex-row 
          items-center justify-between h-full
        "
      >
        <div className="max-w-xl text-center lg:text-left mt-10 lg:mt-0">
          <h2 className="text-slate-300 uppercase tracking-[0.2em] text-base sm:text-lg md:text-xl">
            So, you want to travel to
          </h2>
          <h1 className="text-6xl sm:text-8xl md:text-[150px] font-serif uppercase mt-6">
            Space
          </h1>
          <p className="mt-6 text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed px-2 sm:px-6 lg:px-0">
            Let’s face it: if you want to go to space, you might as well
            genuinely go to outer space and not hover kind of on the edge of it.
            Well sit back, and relax because we’ll give you a truly out of this
            world experience!
          </p>
        </div>

        <div className="flex items-center justify-center mt-16 lg:mt-0">
          <Link
            to="/destination"
            className="
              w-28 h-28 sm:w-40 sm:h-40 lg:w-56 lg:h-56 
              rounded-full bg-white text-black 
              flex items-center justify-center 
              text-lg sm:text-xl cursor-pointer lg:text-2xl 
              font-normal uppercase tracking-widest 
              hover:shadow-[0_0_0_2rem_rgba(255,255,255,0.1)] 
              transition-all
            "
          >
            Explore
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Home;
