import React, { useState } from "react";

const destinations = [
  {
    name: "Moon",
    image: "/assets/destination/image-moon.png",
    desc: "See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
    distance: "384,400 KM",
    travel: "3 DAYS",
  },
  {
    name: "Mars",
    image: "/assets/destination/image-mars.png",
    desc: "Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s two and a half times the size of Everest!",
    distance: "225 MIL. KM",
    travel: "9 MONTHS",
  },
  {
    name: "Europa",
    image: "/assets/destination/image-europa.png",
    desc: "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With its icy surface, it’s perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug winter cabin.",
    distance: "628 MIL. KM",
    travel: "3 YEARS",
  },
  {
    name: "Titan",
    image: "/assets/destination/image-titan.png",
    desc: "The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of Saturn’s rings.",
    distance: "1.6 BIL. KM",
    travel: "7 YEARS",
  },
];

const Destination: React.FC = () => {
  const [active, setActive] = useState(0);
  const planet = destinations[active];

  return (
    <section
      className="min-h-screen bg-cover bg-center bg-no-repeat text-white"
      style={{
        backgroundImage:
          "url('/assets/destination/background-destination-desktop.jpg')",
      }}
    >
      <div className="container mx-auto px-6 py-56 md:px-12 md:py-24">
        <h2 className="uppercase text-lg md:text-xl tracking-[0.2em] text-slate-300 mb-12 text-center md:text-left">
          <span className="font-bold text-white/50 mr-4">01</span> Pick your
          destination
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <img
              src={planet.image}
              alt={planet.name}
              className="w-48 h-48 md:w-80 md:h-80 object-contain"
            />
          </div>

          <div className="text-center md:text-left max-w-lg mx-auto md:mx-0">
            <div className="flex gap-6 justify-center md:justify-start mb-6 uppercase tracking-widest text-slate-300 text-sm">
              {destinations.map((d, i) => (
                <button
                  key={d.name}
                  onClick={() => setActive(i)}
                  className={`pb-2 border-b-2 transition ${
                    i === active
                      ? "border-white text-white"
                      : "border-transparent hover:border-slate-500 cursor-pointer"
                  }`}
                >
                  {d.name}
                </button>
              ))}
            </div>

            <h1 className="text-6xl md:text-7xl font-serif uppercase">
              {planet.name}
            </h1>
            <p className="mt-6 text-slate-300 leading-relaxed">{planet.desc}</p>

            <div className="w-full h-px bg-white/20 my-8"></div>

            <div className="flex flex-col md:flex-row gap-8 md:gap-20 justify-center md:justify-start">
              <div>
                <p className="uppercase text-slate-400 text-sm tracking-widest">
                  Avg. Distance
                </p>
                <p className="text-2xl font-serif">{planet.distance}</p>
              </div>
              <div>
                <p className="uppercase text-slate-400 text-sm tracking-widest">
                  Est. Travel Time
                </p>
                <p className="text-2xl font-serif">{planet.travel}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Destination;
