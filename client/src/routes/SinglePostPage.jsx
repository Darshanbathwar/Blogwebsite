import React from "react";
import Image from "../components/Image";
import { Link } from "react-router-dom";
import PostMenuActions from "../components/PostMenuActions";
import Search from "../components/Search";
import Comment from "../components/Comments";

const SinglePostPage = () => {
  return (
    <div className="flex flex-col gap-8 px-40 mt-12">
      {/* detail */}
      <div className="flex  gap-8">
        <div className="lg:w-3/5 flex flex-col gap-8">
          <h1 className="text-3xl font-bold">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ullam modi
            eum aut.
          </h1>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>Written by</span>
            <Link className="text-blue-400">John Doe</Link>
            <span>on</span>
            <Link className="text-blue-400">Web Design</Link>
            <span>2 days ago</span>
          </div>
          <p className="text-lg font-medium">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus
            nobis commodi odio animi minima, ex ipsum soluta nostrum est aliquam
            libero, omnis reiciendis sit in nisi praesentium dolorum, placeat
            cupiditate optio. Deserunt quo, nulla hic quod earum nam nisi nemo.
          </p>
        </div>
        <div className="hidden lg:block w-2/5">
          <Image src="postImg.jpeg" className="rounded-3xl" />
        </div>
      </div>
      {/* content */}
      <div className="flex flex-col gap-8 md:flex-row ">
        {/* left */}
        <div className="left flex flex-col gap-6 lg:text-lg text-justify">
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatum
            dolorem deleniti corporis consequatur architecto autem asperiores
            dolor repudiandae facilis, blanditiis minus est aliquam nulla nam
            quae fuga pariatur hic vero omnis illum ab culpa magni minima qui.
            Voluptatem deleniti dolorem repellat asperiores tempore non,
            cupiditate illo perferendis aliquam eos? Consequatur, similique
            architecto odit id quas blanditiis obcaecati in velit placeat
            aspernatur dolorum, recusandae eligendi, quod eius totam iste
            temporibus. Expedita eaque dolore minus ipsum beatae reiciendis
            laudantium ullam exercitationem quam!
          </p>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatum
            dolorem deleniti corporis consequatur architecto autem asperiores
            dolor repudiandae facilis, blanditiis minus est aliquam nulla nam
            quae fuga pariatur hic vero omnis illum ab culpa magni minima qui.
            Voluptatem deleniti dolorem repellat asperiores tempore non,
            cupiditate illo perferendis aliquam eos? Consequatur, similique
            architecto odit id quas blanditiis obcaecati in velit placeat
            aspernatur dolorum, recusandae eligendi, quod eius totam iste
            temporibus. Expedita eaque dolore minus ipsum beatae reiciendis
            laudantium ullam exercitationem quam!
          </p>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatum
            dolorem deleniti corporis consequatur architecto autem asperiores
            dolor repudiandae facilis, blanditiis minus est aliquam nulla nam
            quae fuga pariatur hic vero omnis illum ab culpa magni minima qui.
            Voluptatem deleniti dolorem repellat asperiores tempore non,
            cupiditate illo perferendis aliquam eos? Consequatur, similique
            architecto odit id quas blanditiis obcaecati in velit placeat
            aspernatur dolorum, recusandae eligendi, quod eius totam iste
            temporibus. Expedita eaque dolore minus ipsum beatae reiciendis
            laudantium ullam exercitationem quam!
          </p>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatum
            dolorem deleniti corporis consequatur architecto autem asperiores
            dolor repudiandae facilis, blanditiis minus est aliquam nulla nam
            quae fuga pariatur hic vero omnis illum ab culpa magni minima qui.
            Voluptatem deleniti dolorem repellat asperiores tempore non,
            cupiditate illo perferendis aliquam eos? Consequatur, similique
            architecto odit id quas blanditiis obcaecati in velit placeat
            aspernatur dolorum, recusandae eligendi, quod eius totam iste
            temporibus. Expedita eaque dolore minus ipsum beatae reiciendis
            laudantium ullam exercitationem quam!
          </p>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Odit animi
            voluptas veritatis, minus quisquam, unde saepe commodi cumque
            nesciunt officia tempore aut hic quod expedita a tempora quo
            laboriosam nam magnam similique repellendus eaque reiciendis
            voluptatem! Itaque aliquam odit adipisci exercitationem mollitia
            quidem labore repellat fuga deleniti laboriosam, nulla ex
            accusantium veniam amet hic recusandae eligendi totam sit modi quae
            obcaecati dicta velit! Illum obcaecati enim dolores mollitia
            distinctio dignissimos!
          </p>
        </div>
        <div className="menu px-4 sticky top-8 h-max">
          <h1 className="mt-8 mb-4  text-sm font-medium">Author</h1>
          <div className="flex items-center gap-4">
            <Image
              src="userImg.jpeg"
              className="w-12 h-12 rounded-full
         object-cover"
              w={48}
              h={48}
            />
            <Link className=" text-blue-800">John Doe</Link>
            </div>
            <p className="text-gray-600 mx-2">Lorem ipsum dolor sit amet, consectetur adipisicing.</p>
            <div className="flex gap-2">
              <Link>
                <Image
                  src="facebook.svg"
                  className="w-12 h-12 rounded-full
                object-cover"
                />
              </Link>
              <Link>
                <Image
                  src="instagram.svg"
                  className="w-12 h-12 rounded-full
                object-cover"
                />
              </Link>
            </div>
          
          <PostMenuActions />
          <h1 className="mt-8 mb-4 text-sm font-medium">Categories</h1>
          <div className="cats flex flex-col text-sm">
            <Link className="underline">All</Link>
            <Link className="underline" to="/">Web Design</Link>
            <Link className="underline" to="/">Development</Link>
            <Link className="underline" to="/">Databases</Link>
            <Link className="underline" to="/">Search Engines</Link>
            <Link className="underline" to="/">Marketing</Link>
          </div>
          <h1 className="mt-8 mb-4 text-sm font-medium">Search</h1>
          <Search />
        </div>
      </div>
      <Comment />
    </div>
  );
};

export default SinglePostPage;
