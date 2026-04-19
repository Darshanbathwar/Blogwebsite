import React from "react";
import Image from "./Image";

const Comment = () => {
  return (
    <div className="p-4 rounded-xl bg-slate-200 mb-8">
      <div className="flex items-center gap-4">
        <Image
          src="userImg.jpeg"
          w={40}
          className="w-10 h-10 rounded-full object-cover"
        />
        <span className="font-medium ">John Doe</span>
        <span className="text-sm text-gray-500 ">2 days ago</span>
      </div>
      <div className="c mt-4">
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id, omnis
          sequi, dolor quaerat nisi quam autem cum fugit molestias blanditiis
          odit similique consequatur accusantium quas magni porro voluptates
          culpa velit facilis. Sed, repellendus odio?
        </p>
      </div>
    </div>
  );
};

export default Comment;
