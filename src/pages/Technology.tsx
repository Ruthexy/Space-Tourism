import React, { useState } from "react";

interface TechItem {
  name: string;
  desc: string;
  portrait: string;
  landscape: string;
}

const technologies: TechItem[] = [
  {
    name: "Launch vehicle",
    desc: "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!",
    portrait: "/assets/technology/image-launch-vehicle-portrait.jpg",
    landscape: "/assets/technology/image-launch-vehicle-landscape.jpg",
  },
  {
    name: "Spaceport",
    desc: "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to a seaport for ships or an airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth's rotation for launch.",
    portrait: "/assets/technology/image-spaceport-portrait.jpg",
    landscape: "/assets/technology/image-spaceport-landscape.jpg",
  },
  {
    name: "Capsule",
    desc: "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained.",
    portrait: "/assets/technology/image-space-capsule-portrait.jpg",
    landscape: "/assets/technology/image-space-capsule-landscape.jpg",
  },
];

const Technology: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const tech = technologies[current];

  return (
    <section
      className="
        min-h-screen w-full text-white
        bg-[url('/assets/technology/background-technology-mobile.jpg')]
        sm:bg-[url('/assets/technology/background-technology-tablet.jpg')]
        lg:bg-[url('/assets/technology/background-technology-desktop.jpg')]
        bg-cover bg-center bg-no-repeat
      "
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-28 py-16 md:py-20 lg:py-28">
        <h2 className="uppercase tracking-widest text-slate-300 text-base md:text-lg">
          <span className="font-bold text-slate-500 mr-3">03</span> Space Launch
          101
        </h2>

        <div className="mt-6 lg:mt-10 grid grid-cols-1 lg:grid-cols-2 lg:items-center gap-10 lg:gap-16">
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <picture>
              <source media="(max-width: 1023px)" srcSet={tech.landscape} />

              <img
                src={tech.portrait}
                alt={tech.name}
                className="w-full max-w-2xl lg:max-w-lg object-cover lg:object-contain"
              />
            </picture>
          </div>

          <div className="order-3 lg:order-1">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
              <div className="hidden lg:flex lg:flex-col gap-5">
                {[0, 1, 2].map((i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    aria-current={current === i}
                    aria-label={`Technology ${i + 1}`}
                    className={`w-14 h-14 rounded-full border flex items-center justify-center text-lg font-bold transition-colors
                      ${
                        current === i
                          ? "bg-white text-black border-white"
                          : "border-white text-white hover:bg-white/20"
                      }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <div className="text-center lg:text-left max-w-xl">
                <p className="uppercase tracking-widest text-slate-400 text-sm">
                  The terminology…
                </p>
                <h3 className="uppercase font-bold mt-2 mb-5 text-4xl sm:text-5xl lg:text-7xl leading-tight">
                  {tech.name}
                </h3>
                <p className="text-slate-300 leading-relaxed mx-auto lg:mx-0 max-w-[32rem]">
                  {tech.desc}
                </p>
              </div>
            </div>
          </div>

          <div className="order-2 lg:hidden flex justify-center gap-4">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-current={current === i}
                aria-label={`Technology ${i + 1}`}
                className={`w-10 h-10 rounded-full border flex items-center justify-center text-base font-bold transition-colors
                  ${
                    current === i
                      ? "bg-white text-black border-white"
                      : "border-white text-white hover:bg-white/20"
                  }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;
