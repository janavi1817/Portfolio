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
    console.log("Seeding database with Janavi's portfolio...");
    
    // Seed Projects - Janavi's actual projects
    await storage.createProject({
      title: "Ticket Booking Agent",
      description: "An intelligent Agentic AI system that automates ticket booking workflows using natural language processing and autonomous decision-making capabilities.",
      imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
      tags: ["Agentic AI", "Python", "NLP"],
      isFeatured: true
    });
    
    await storage.createProject({
      title: "Math With Hand Gesture",
      description: "Computer vision application using OpenCV to recognize hand gestures and perform mathematical operations in real-time.",
      imageUrl: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&q=80&w=1000",
      tags: ["OpenCV", "Python", "Computer Vision"],
      isFeatured: true
    });

    await storage.createProject({
      title: "Automatic Plant Watering System",
      description: "IoT-based smart irrigation system using Arduino Uno R3, soil moisture sensors, and 5V relay for automated plant care.",
      imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&q=80&w=1000",
      tags: ["Arduino", "IoT", "Sensors"],
      isFeatured: true
    });

    await storage.createProject({
      title: "Hospital Database Management System",
      description: "Comprehensive database solution for hospital management using SQL, DBMS principles, and relational algebra for efficient data handling.",
      imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?auto=format&fit=crop&q=80&w=1000",
      tags: ["SQL", "DBMS", "MySQL"],
      isFeatured: false
    });

    await storage.createProject({
      title: "Student Calc",
      description: "Cross-platform mobile calculator application built with Flutter and Dart, featuring a clean UI and essential calculation functions for students.",
      imageUrl: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&q=80&w=1000",
      tags: ["Flutter", "Dart", "Mobile App"],
      isFeatured: false
    });

    // Seed Experience - Janavi's actual experience
    await storage.createExperience({
      role: "Mobile App Development Intern",
      company: "RunShaw Technologies Pvt. Ltd.",
      duration: "Jul 2025 - Aug 2025",
      description: "Developed mobile applications using Flutter framework. Gained hands-on experience in app development lifecycle, UI/UX implementation, and cross-platform development practices.",
      order: 1
    });
    
    await storage.createExperience({
      role: "Event Coordinator",
      company: "MITM Innovatex Club",
      duration: "2023 - Present",
      description: "Actively contributed to innovation-driven events and technical activities at the institute. Organized workshops and hackathons to foster technical skills among students.",
      order: 2
    });

    await storage.createExperience({
      role: "Volunteer Teacher",
      company: "Arivu Program",
      duration: "2024",
      description: "Taught government school children as part of a community outreach initiative. Enhanced social impact and developed leadership and communication skills.",
      order: 3
    });

    // Seed Skills - Janavi's actual skills
    const skillsList = [
      { name: "Python", category: "Languages", proficiency: 90 },
      { name: "C", category: "Languages", proficiency: 85 },
      { name: "Dart (Flutter)", category: "Languages", proficiency: 75 },
      { name: "Agentic AI", category: "AI/ML", proficiency: 80 },
      { name: "Scikit-learn", category: "AI/ML", proficiency: 85 },
      { name: "NumPy & Pandas", category: "AI/ML", proficiency: 85 },
      { name: "Seaborn", category: "Data Viz", proficiency: 80 },
      { name: "MongoDB", category: "Database", proficiency: 75 },
      { name: "MySQL", category: "Database", proficiency: 80 },
      { name: "Git & GitHub", category: "Tools", proficiency: 85 },
      { name: "Jupyter Notebook", category: "Tools", proficiency: 90 },
      { name: "Android Studio", category: "Tools", proficiency: 70 },
      { name: "OpenCV", category: "AI/ML", proficiency: 75 }
    ];
    
    for (const skill of skillsList) {
      await storage.createSkill(skill);
    }

    // Seed Education - Janavi's actual education
    await storage.createEducation({
      degree: "B.E. in Computer Science (AI & ML)",
      school: "Maharaja Institute of Technology Mysore (MITM)",
      year: "2023 - 2027",
      description: "CGPA: 8.59/10. Specializing in Artificial Intelligence and Machine Learning with focus on practical applications and research."
    });

    console.log("Database seeded successfully!");
  }
}
