import React from "react";
import Search from "../components/Search";
import { Link } from "react-router-dom";

const SideMenu = () => {
  return (
    <div className="h-max px-4 sticky top-8">
      <h1 className="mb-4 text-sm font-medium ">Search </h1>
      <Search />
      <h1 className="mb-4 text-sm font-medium ">Filter </h1>
      <div className="flex flex-col gap-2 text-sm mb-2">
        <label
          htmlFor=""
          className="flex items-center gap-2 cursor-pointer flex-row"
        >
          
          <input
            type="radio"
            name="sort"
            value="newest"
            className="appearance-none w-4 h-4 border-[1.5px] cursor-pointer rounded-sm bg-slate-200 checked:bg-blue-500"
          />
          Newest
        </label>
        <label
          htmlFor=""
          className="flex items-center gap-2 cursor-pointer flex-row"
        >
          
          <input
            type="radio"
            name="sort"
            value="most-popular"
            className="appearance-none w-4 h-4 border-[1.5px] cursor-pointer rounded-sm bg-slate-200 checked:bg-blue-500"
          />
          Most popular
        </label>
        <label
          htmlFor=""
          className="flex items-center gap-2 cursor-pointer flex-row"
        >
          
          <input
            type="radio"
            name="sort"
            value="trending"
            className="appearance-none w-4 h-4 border-[1.5px] cursor-pointer rounded-sm bg-slate-200 checked:bg-blue-500"
          />
          Trending
        </label>
        <label
          htmlFor=""
          className="flex items-center gap-2 cursor-pointer flex-row"
        >
          
          <input
            type="radio"
            name="sort"
            value="oldest"
            className="appearance-none w-4 h-4 border-[1.5px] cursor-pointer rounded-sm bg-slate-200 checked:bg-blue-500"
          />
          Oldest
        </label>
      </div>
      <h1 className="mb-4 text-sm font-medium ">Categories </h1>
      <div className="flex flex-col gap-2 text-sm">
        <Link className="underline" to="/posts">
          All
        </Link>
        <Link className="underline" to="/posts?cat=web-design">
          Web Design
        </Link>
        <Link className="underline" to="/posts?cat=development">
          Development
        </Link>
        <Link className="underline" to="/posts?cat=databases">
          Databases
        </Link>
        <Link className="underline" to="/posts?cat=seo">
          Search Engine
        </Link>
        <Link className="underline" to="/posts?cat=marketing">
          Marketing
        </Link>
      </div>
    </div>
  );
};

export default SideMenu;
