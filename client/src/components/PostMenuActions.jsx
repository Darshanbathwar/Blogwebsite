import React from "react";

const PostMenuActions = () => {
  return (
    <div className="">
      <h1>Actions</h1>
      <div className="my flex">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          width="20px"
          height="20px"
        >
          <path
            d="M12 4C10.3 4 9 5.3 9 7v34c0 1.7 1.3 3 3 3h24c1.7 0 3-1.3 3-3V7c0-1.7-1.3-3-3-3H12z"
            stroke="black"
            strokeWidth="2"
          />
        </svg>
        <span>Save this post</span>
      </div>
      <div className="my flex">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          width="20px"
          height="20px"
        >
          <path
            d="M12 4C10.3 4 9 5.3 9 7v34c0 1.7 1.3 3 3 3h24c1.7 0 3-1.3 3-3V7c0-1.7-1.3-3-3-3H12z"
            stroke="black"
            strokeWidth="2"
          />
        </svg>
        <span>Delete this post</span>
      </div>
    </div>
  );
};

export default PostMenuActions;
