import React, { useState } from "react";

interface CrewMember {
  role: string;
  name: string;
  bio: string;
  image: string;
}

const crew: CrewMember[] = [
  {
    role: "Commander",
    name: "Douglas Hurley",
    bio: "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.",
    image: "/assets/crew/image-douglas-hurley.png",
  },
  {
    role: "Mission Specialist",
    name: "Mark Shuttleworth",
    bio: "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. He became the first South African in space as a space tourist.",
    image: "/assets/crew/image-mark-shuttleworth.png",
  },
  {
    role: "Pilot",
    name: "Victor Glover",
    bio: "Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18. He was a crew member of Expedition 64.",
    image: "/assets/crew/image-victor-glover.png",
  },
  {
    role: "Flight Engineer",
    name: "Anousheh Ansari",
    bio: "Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS.",
    image: "/assets/crew/image-anousheh-ansari.png",
  },
];

const Crew: React.FC = () => {
  const [index, setIndex] = useState(0);
  const member = crew[index];

  return (
    <section
      className="
        min-h-screen w-full text-white 
        bg-[url('/assets/crew/background-crew-mobile.jpg')] 
        sm:bg-[url('/assets/crew/background-crew-tablet.jpg')] 
        lg:bg-[url('/assets/crew/background-crew-desktop.jpg')] 
        bg-cover bg-no-repeat bg-center
        flex flex-col md:flex-row items-center md:items-start justify-between
        px-6 md:px-20 lg:px-32 py-24 md:py-32 relative
      "
    >
      <h2 className="uppercase text-lg md:text-xl tracking-[3px] text-slate-400 mb-8 md:absolute md:top-24 md:left-20">
        <span className="font-bold text-slate-600 mr-4">02</span> Meet your crew
      </h2>

      <div className="flex-1 flex flex-col items-center md:items-start mt-10 md:mt-40">
        <p className="uppercase text-slate-400 text-lg md:text-xl">
          {member.role}
        </p>
        <h3 className="uppercase text-3xl md:text-5xl font-bellefair mt-2">
          {member.name}
        </h3>
        <p className="text-slate-300 max-w-md mt-6 text-center md:text-left leading-relaxed">
          {member.bio}
        </p>

        <div className="flex gap-4 py-10 mt-10">
          {crew.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 cursor-pointer rounded-full ${
                i === index ? "bg-white" : "bg-slate-500/50"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="flex justify-center md:justify-end mt-10 md:mt-0">
        <img
          src={member.image}
          alt={member.name}
          className="h-72 md:h-[500px] object-contain"
        />
      </div>
    </section>
  );
};

export default Crew;
