import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({
      status: "healthy",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      message: "Server is running successfully"
    });
  });

  // Get project data
  app.get("/api/data", (req, res) => {
    const projectData = [
      {
        id: "frontend",
        name: "React Frontend",
        description: "Frontend application built with React",
        status: "running" as const,
        port: 5000,
        framework: "React"
      },
      {
        id: "backend", 
        name: "Node.js Backend",
        description: "Backend API server built with Node.js",
        status: "running" as const,
        port: 8000,
        framework: "Node.js"
      }
    ];
    res.json(projectData);
  });

  // Create new data entry
  app.post("/api/data", (req, res) => {
    const { name, description } = req.body;
    
    if (!name || !description) {
      return res.status(400).json({ error: "Name and description are required" });
    }

    const newData = {
      id: Date.now().toString(),
      name,
      description,
      status: "running" as const,
      port: 3000,
      framework: "Custom"
    };

    res.status(201).json(newData);
  });

  // Get API endpoints documentation
  app.get("/api/endpoints", (req, res) => {
    const endpoints = [
      {
        method: "GET",
        path: "/api/health",
        description: "Returns server status and uptime",
        tag: "Health check"
      },
      {
        method: "GET", 
        path: "/api/data",
        description: "Retrieves application data",
        tag: "Get data"
      },
      {
        method: "POST",
        path: "/api/data", 
        description: "Creates new data entry",
        tag: "Create data"
      },
      {
        method: "GET",
        path: "/api/endpoints",
        description: "Returns API documentation",
        tag: "Documentation"
      }
    ];
    res.json(endpoints);
  });

  const httpServer = createServer(app);
  return httpServer;
}
