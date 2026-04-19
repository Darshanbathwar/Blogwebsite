import React from "react";
import { Link } from "react-router-dom";
import MainLayout from "../Layout/MainLayout";
import MainCategories from "../components/MainCategories";
import FeaturedPosts from "../components/FeaturedPosts";
import PostList from "../components/PostList";

const Homepage = () => {
  return (
    <div className="flex flex-col mt-6 mx-14 pl-4 gap-4">
      {/* Breadcrumbs */}
      <div className="flex gap-4">
        <Link to="/">Home</Link>
        <span>◾</span>
        <span className="text-blue-800 ">Blogs and articles</span>
      </div>
      {/* Introduction */}
      <div className="flex items-center justify-between">
      {/* titles */}
      <div className="">
        <h1 className="text-gray-800 lg:text-xl text-2xl md:text-5xl xl:text-6xl font-bold ">
          Lorem, ipsum dolor sit amet consectetur adipisicing.
        </h1>
        <p className="mt-8 text-md md:text-xl">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
          ratione omnis ex. Dignissimos molestiae at accusamus harum itaque, sed
          veritatis accusantium tempora recusandae incidunt vero blanditiis a
          enim velit eaque alias, corrupti optio suscipit?
        </p>
        </div>
        {/* animated button */}
        <Link to="write" className=" hidden md:block relative rounded-full">
          <svg viewBox="0 0 200 200" width="150" height="150" className="animatedButton">
            <path
              id="circlePath"
              fill="none"
              d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
            />
            <text className="text-lg">
              <textPath href="#circlePath" startOffset="0%">
                Write your blog
              </textPath>

              <textPath href="#circlePath" startOffset="50%">
                Share your idea
              </textPath>
            </text>
            
          </svg>
          <button className="bg-blue-800 absolute top-0 right-[2vw] bottom-0 m-auto w-20 rounded-full flex h-20 w items-center justify-center" >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="50" height="50" fill="none" stroke="white" strokeWidth="2">
        <line x1="6" y1="18" x2="18" y2="6" />
        <polyline points="9 6 18 6 18 15" />
      </svg>
      </button>
        </Link>
      </div>
    {/*categories*/} 
    <MainCategories/>
     {/*featured posts*/}
     <FeaturedPosts/>
      {/*post list*/}
      <div className="postlists">
      <h1 className="my-8 text-2xl text-gray-600">Recent posts</h1>
      <PostList/>
      </div>
    </div>
  );
};

export default Homepage;
