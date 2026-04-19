import 'dotenv/config'; // This loads .env automatically (ESM style)
import express from "express";
import userRouter from "./routes/user.route.js";
import postRouter from "./routes/post.route.js";
import commentRouter from "./routes/comment.route.js";
import connectDB from "./lib/connectDB.js";
import webHookRouter from "./routes/webhook.route.js"; // This should contain the clerkWebHook function
import cors from "cors";
import { ClerkExpressWithAuth } from "@clerk/clerk-sdk-node";
import {clerkMiddleware, requireAuth} from "@clerk/express";

const app = express();

// 1. Apply global middleware that should run first for all requests
app.use(cors()); // Handles Cross-Origin Resource Sharing
console.log("Clerk publishable key: ",process.env.CLERK_PUBLISHABLE_KEY)

app.use(clerkMiddleware()); // Clerk middleware for authentication
// 2. Define the webhook route BEFORE the global JSON parser.
// This is the most crucial step. We use `express.raw` ONLY for this specific route
// to ensure we get the request body as a raw buffer for signature verification.
// We also specify `app.post` because webhooks are received via POST requests.
app.use("/webhooks", webHookRouter);

// 3. Now, apply the global JSON parser for ALL OTHER routes.
// Any request that is not a POST to '/webhooks' will pass through this.
app.use(express.json());



// 4. Define your other application routes
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/users", userRouter);
app.use("/posts", postRouter);
app.use("/comments", commentRouter);

// 5. Global error handling middleware (should be last)
app.use((error, req, res, next) => {
  res.status(error.status || 500);

  res.json({
    message: error.message || "Something went wrong",
    status: error.status,
    // Best practice: only show stack trace in development
    stack: process.env.NODE_ENV === "development" ? error.stack : "🥞",
  });
});

// 6. Connect to DB and start the server
app.listen(3000, async () => {
  try {
    await connectDB();
    console.log("✅ Database connected successfully.");
    console.log("🚀 Server listening on port 3000");
  } catch (error) {
    console.error("❌ Failed to connect to the database", error);
    process.exit(1); // Exit if DB connection fails
  }
});