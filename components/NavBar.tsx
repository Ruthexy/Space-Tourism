import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";

const links = [
  { to: "/", label: "Home", number: "00" },
  { to: "/destination", label: "Destination", number: "01" },
  { to: "/crew", label: "Crew", number: "02" },
  { to: "/technology", label: "Technology", number: "03" },
];

const NavBar: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 w-full flex items-center justify-between px-6 md:px-12 py-6 z-50">
      {/* Logo */}
      <Link to="/" className="text-white">
        <img
          src="/assets/shared/logo.svg"
          alt="Logo"
          className="w-10 h-10 md:w-12 md:h-12"
        />
      </Link>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-12 bg-white/5 backdrop-blur-lg px-16">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) =>
              `relative py-8 tracking-widest uppercase text-sm md:text-base 
              ${isActive ? "text-white" : "text-slate-300 hover:text-white"}`
            }
          >
            <span className="font-bold mr-2 hidden lg:inline">{l.number}</span>
            {l.label}
            {/* underline effect */}
            {/* {({ isActive }) =>
              isActive && (
                <span className="absolute bottom-0 left-0 w-full h-[3px] bg-white"></span>
              )
            } */}
          </NavLink>
        ))}
      </nav>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="md:hidden text-white"
        aria-label="Toggle Menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          {open ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* Mobile Navigation */}
      {open && (
        <div className="absolute top-20 right-6 bg-white/5 backdrop-blur-lg rounded-lg p-6 md:hidden flex flex-col gap-6">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `uppercase tracking-widest text-white ${
                  isActive ? "border-b-2 border-white" : ""
                }`
              }
            >
              <span className="font-bold mr-2">{l.number}</span>
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};

export default NavBar;
