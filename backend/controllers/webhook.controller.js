import userModel from "../models/user.model.js";
import { Webhook } from "svix";

export const clerkWebHook = async (req, res) => {
  console.log("Webhook endpoint hit"); // Add this line
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

  const headers = req.headers;

  const wh = new Webhook(WEBHOOK_SECRET);
  let evt;
  try {
    // Use the raw body for verification
    if (!req.body) {
      throw new Error("Missing raw body. Ensure middleware sets req.body to the raw request body.");
    }
    evt = wh.verify(req.body, headers);
    console.log("Webhook Event Data:", evt); // ✅ Log here
  } catch (err) {
    console.error("Webhook verification failed:", err.message);
    res.status(400).json({
      message: "Webhook verification failed",
      error: err.message,
    });
    return;
  }
  if (evt.type === "user.created") {
    try {
      // Clerk uses snake_case: email_addresses
      const emailArr = evt.data.email_addresses || [];
      const email =
        emailArr.length > 0 && emailArr[0].email_address
          ? emailArr[0].email_address
          : null;

      if (!email) {
        throw new Error("No email found in webhook payload.");
      }

      const newUser = new userModel({
        clerkId: evt.data.id,
        // Using email prefix as fallback for Google logins that lack a username
        username: evt.data.username || email.split("@")[0] || "unknown",
        email,
        // Clerk recently prefers image_url over profile_image_url
        img: evt.data.image_url || evt.data.profile_image_url,
      });
      await newUser.save();
      console.log("New user saved successfully:", newUser);
    } catch (error) {
      console.error("Error saving user to database:", error);
      return res.status(500).json({
        message: "Failed to save user to database",
        error: error.message,
      });
    }
  }
  if (evt.type === "user.deleted") {
    await userModel.findOneAndDelete({
      clerkId: evt.data.id,
    });
  }

  return res.status(200).json({
    message: "Webhook received",
  });
};

/*
  Make sure to add this middleware to your Express app before your webhook route:
  This will capture the raw body for webhook verification.
*/
import bodyParser from "body-parser";
import express from "express";

export const rawBodyMiddleware = bodyParser.raw({ type: "*/*" });

// In your main server file (e.g., app.js or index.js), use:
// import { rawBodyMiddleware } from './controllers/webhook.controller.js';
// app.post("/api/webhook", rawBodyMiddleware, clerkWebHook);
