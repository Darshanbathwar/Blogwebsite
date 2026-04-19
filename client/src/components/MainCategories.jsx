import React from "react";
import { Link } from "react-router-dom";

const MainCategories = () => {
  return (
    <div
      className="hidden md:flex bg-white rounded-3xl xl:rounded-full shadow-lg items-center justify-between gap-2
    "
    >
      {/* links */}
      <div className="flex gap-8 items-center justify-between flex-wrap">
      <Link to="/posts" className=" bg-blue-800 px-4 py-2 text-white rounded-full">All posts</Link>
      <Link to="/posts?cat=Development" className="hover:bg-blue-50 py-2 text-black rounded-full">Development</Link>
      <Link to="/posts?cat=Database" className="hover:bg-blue-50 py-2 px-4  text-black rounded-full">Database</Link>
      <Link to="/posts?cat=Search-Engine" className="hover:bg-blue-50 px-4  py-2 text-black rounded-full">Search Engine</Link>
      <Link to="/posts?cat=marketing" className="hover:bg-blue-50 px-4  py-2 text-black rounded-full">Marketing</Link>
      <div className="search w-20 pl-[30vw] pr-8 p-2 rounded-full "><input className="rounded-full p-2 pl-6 px-2" type="text" placeholder="search a post"/></div>

      </div>
      {/* search */}

    </div>
  );
};

export default MainCategories;
