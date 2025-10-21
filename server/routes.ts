import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactMessageSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.parse(req.body);
      const message = await storage.createContactMessage(validatedData);
      
      res.json({
        success: true,
        message: "Message received successfully",
        data: message,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message || "Invalid request data",
      });
    }
  });

  // Optional: Get all contact messages (for admin purposes)
  app.get("/api/contact", async (req, res) => {
    try {
      const messages = await storage.getAllContactMessages();
      res.json({
        success: true,
        data: messages,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to retrieve messages",
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
