import React from "react";
import Image from "./Image";
import { Link } from "react-router-dom";

const PostListItem = () => {
  return (
    <div className="md:flex gap-4 px-20">
      <Image src="postImg.jpeg" w={500} className="rounded-2xl object-cover" />
      <div className="">
        <Link to="/test" className="text-4xl font-semibold">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ullam modi
          eum aut.
        </Link>
        <div className="flex flex-col items-start gap-4 text-gray-400 text-sm">
          <div className="det flex gap-2 mt-2">
          <span>Written by</span>
          <Link className="text-blue-800">John Doe</Link>
          <span>on</span>
          <Link className="text-blue-800">Web Design</Link>
          <span>2 days ago</span>
          </div>
          <p className="desc">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet
            explicabo officia quod labore, ad, quae iure natus suscipit
            perferendis reiciendis iste? Perspiciatis dolore doloremque aliquam
            aperiam! Est illo vero accusamus placeat aut itaque sequi!
          </p>
        </div>
      </div>
    </div>
  );
};

export default PostListItem;
