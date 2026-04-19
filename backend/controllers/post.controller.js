import postModel from "../models/post.model.js";
import userModel from "../models/user.model.js";
import "dotenv/config";

export const getPosts = async (req, res) => {
  const posts = await postModel.find();
  res.status(200).json(posts);
};

export const getPost = async (req, res) => {
  const slug = req.params;
  const post = await postModel.findOne(slug);
  res.status(200).json(post);
};

export const createPost = async (req, res) => {
  console.log("typeof req.auth:", typeof req.auth); // <-- Add this line
  try {
    if (!req.auth() || !req.auth().userId) {
      return res.status(401).json({ message: "Unauthorized user" });
    }
    const clerkId = req.auth().userId;

    const user = await userModel.findOne({ clerkId });

    if (!user) {
      return res.status(404).json("User not found!");
    }

    const newPost = new postModel({ user: user._id, ...req.body });

    const post = await newPost.save();
    // Use status 201 for "Created"
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const deletePost = async (req, res) => {
  try {
    if (!req.auth() || !req.auth().userId) {
      return res.status(401).json("Not authenticated!");
    }
    const clerkId = req.auth().userId;
    const user = await userModel.findOne({ clerkId });
    if (!user) {
      return res.status(404).json("User not found!");
    }
    const deletedPost = await postModel.findOneAndDelete({
      _id: req.params.id,
      user: user._id,
    });
    if (!deletedPost) {
      return res.status(403).json("You can delete only your posts!");
    }
    res.status(200).json("Post has been deleted");
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 1. The authentication middleware (e.g., Clerk) is not applied correctly in your Express app.
//    - Make sure `clerkMiddleware()` is used before your routes in index.js.

// 2. The request to your API does not include the required authentication headers/tokens.
//    - Check that your frontend or Postman is sending the correct Authorization header (e.g., Bearer token).

// 3. The environment variables for Clerk are not set or are incorrect.
//    - Ensure `CLERK_PUBLISHABLE_KEY` and any secret keys are set in your .env file and loaded properly.

// 4. The route is not protected as expected, or the middleware order is wrong.
//    - The middleware should run before your route handlers.

// 5. The user does not exist in your database (userModel.findOne returns null).
//    - This will return "User not found!" but may be confused with unauthorized if not checked carefully.

// 6. There is a typo or mismatch in the field names (e.g., `clerkId`).