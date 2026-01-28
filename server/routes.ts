import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Projects
  app.get(api.projects.list.path, async (_req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  app.get(api.projects.get.path, async (req, res) => {
    const project = await storage.getProject(Number(req.params.id));
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(project);
  });

  // Experience
  app.get(api.experience.list.path, async (_req, res) => {
    const experience = await storage.getExperience();
    res.json(experience);
  });

  // Skills
  app.get(api.skills.list.path, async (_req, res) => {
    const skills = await storage.getSkills();
    res.json(skills);
  });

  // Education
  app.get(api.education.list.path, async (_req, res) => {
    const education = await storage.getEducation();
    res.json(education);
  });

  // Messages
  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Seed Data if empty
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const projects = await storage.getProjects();
  if (projects.length === 0) {
    console.log("Seeding database...");
    
    // Seed Projects
    await storage.createProject({
      title: "Neon Nexus",
      description: "A futuristic 3D dashboard for managing cyber-assets. Built with Three.js and WebGL.",
      imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000",
      projectUrl: "#",
      tags: ["React", "Three.js", "WebGL"],
      isFeatured: true
    });
    
    await storage.createProject({
      title: "Glitch Stream",
      description: "Real-time video streaming platform with rave-inspired visual effects overlay.",
      imageUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1000",
      repoUrl: "#",
      tags: ["Next.js", "WebRTC", "Framer Motion"],
      isFeatured: true
    });

    await storage.createProject({
      title: "Synthwave Audio Visualizer",
      description: "Audio reactive web application that generates rave visuals based on microphone input.",
      imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000",
      tags: ["WebAudio API", "Canvas", "React"],
      isFeatured: false
    });

    // Seed Experience
    await storage.createExperience({
      role: "Senior Creative Developer",
      company: "CyberSpace Agency",
      duration: "2023 - Present",
      description: "Leading the development of immersive 3D web experiences for global brands. Specializing in WebGL and performance optimization.",
      order: 1
    });
    
    await storage.createExperience({
      role: "Frontend Engineer",
      company: "Future Corp",
      duration: "2021 - 2023",
      description: "Built high-performance React applications with complex animation states. Migrated legacy systems to modern Jamstack architectures.",
      order: 2
    });

    // Seed Skills
    const skillsList = [
      { name: "React / Next.js", category: "Frontend", proficiency: 95 },
      { name: "TypeScript", category: "Languages", proficiency: 90 },
      { name: "Three.js / R3F", category: "3D", proficiency: 85 },
      { name: "GLSL Shaders", category: "3D", proficiency: 75 },
      { name: "Node.js", category: "Backend", proficiency: 80 },
      { name: "PostgreSQL", category: "Database", proficiency: 70 },
      { name: "Framer Motion", category: "Animation", proficiency: 95 }
    ];
    
    for (const skill of skillsList) {
      await storage.createSkill(skill);
    }

    // Seed Education
    await storage.createEducation({
      degree: "B.S. Computer Science (Digital Arts)",
      school: "Tech University",
      year: "2017 - 2021",
      description: "Focused on Computer Graphics and Human-Computer Interaction."
    });

    console.log("Database seeded successfully!");
  }
}
