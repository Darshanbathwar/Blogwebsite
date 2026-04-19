import React, { useState } from "react";
import { useUser } from "@clerk/clerk-react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

const Write = () => {
  const { isLoaded, isSignedIn } = useUser();
  if (!isLoaded) {
    return <div>Loading...</div>;
  }
  if (isLoaded && !isSignedIn) {
    return <div>You should login</div>;
  }
  // Ensure you are using "react-quill" version 2.0.0 or later for compatibility with React 18 and above.
  return (
    <div className="px-20 h-[calc(100vh-64px)] md:h-[80vh] xl:h-[80vh] flex flex-col gap-4">
      <h1 className="text-xl font-light">Create a new post</h1>
      <form action="" className=" flex-1 bg-slate-200 rounded-xl p-2 px-8 items-start flex flex-col gap-6">
        <button type="button" className="p-2 shadow-md rounded-xl ">Add a cover image</button>
        <input type="text" className="text-4xl font-semibold bg-transparent outline-none" placeholder="My awesome story" />
        <div className="cats">
          <label htmlFor="cat">Choose a category:</label>
          <select name="cat" id="cat" className="rounded-xl p-2 bg-white shadow-md">
            <option value="general">General</option>
            <option value="web-design">Web design</option>
            <option value="development">Development</option>
            <option value="databases">Databases</option>
            <option value="seo">Search Engines</option>
            <option value="marketing">Marketing</option>
          </select>
        </div>
        <textarea className="w-full rounded-xl p-4 bg-white shadow-md 
        "
          name="desc"
          id="desc"
          placeholder="A short description"
        ></textarea>
        <ReactQuill theme="snow" className="w-full rounded-xl"/>
        <button className="bg-blue-400 mt-20 rounded-full cursor-pointer px-3 py-2  text-xl">Send</button>
      </form>
    </div>
  );
};

export default Write;
