import React, { useState, useEffect } from "react";
import { IKContext, IKImage } from "imagekitio-react";
import Image from "./Image";
import { Link } from "react-router-dom";
import { SignedIn, SignedOut,SignInButton, UserButton, useAuth } from "@clerk/clerk-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
const { getToken } = useAuth();

useEffect(() => {
  getToken().then((token) => console.log(token));
}, []);

  return (
    <div className="w-full px-16 h-16 md:h-20 flex items-center justify-between">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-4 text-2xl font-bold">
        <Image src="logo.png" w={32} h={32} alt="logo" />
        <span>Darshan</span>
      </Link>

      {/* Mobile Menu Button */}
      <div
        className="md:hidden cursor-pointer text-2xl"
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? "X" : "="}
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center xl:gap-8 font-medium">
        <Link to="/">Home</Link>
        <Link to="/">Trending</Link>
        <Link to="/">Most popular</Link>
        <Link to="/">About</Link>

        <SignedOut>
          <Link to="/login">
            <button className="py-2 px-4 rounded-3xl bg-blue-800 text-white">
              Login 👋🏻
            </button>
          </Link>
        </SignedOut>
        <SignedIn>
          <UserButton />
        </SignedIn>
      </div>
    </div>
  );
};

export default Navbar;
