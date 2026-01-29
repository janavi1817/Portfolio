import {
  projects, experience, skills, education, messages,
  type InsertMessage, type Project, type Experience, type Skill, type Education, type Message
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Projects
  getProjects(): Promise<Project[]>;
  getProject(id: number): Promise<Project | undefined>;

  // Experience
  getExperience(): Promise<Experience[]>;

  // Skills
  getSkills(): Promise<Skill[]>;

  // Education
  getEducation(): Promise<Education[]>;

  // Messages
  createMessage(message: InsertMessage): Promise<Message>;

  // Seeding support
  createProject(project: typeof projects.$inferInsert): Promise<void>;
  createExperience(exp: typeof experience.$inferInsert): Promise<void>;
  createSkill(skill: typeof skills.$inferInsert): Promise<void>;
  createEducation(edu: typeof education.$inferInsert): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getProjects(): Promise<Project[]> {
    return await db.select().from(projects);
  }

  async getProject(id: number): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project;
  }

  async getExperience(): Promise<Experience[]> {
    return await db.select().from(experience).orderBy(experience.order);
  }

  async getSkills(): Promise<Skill[]> {
    return await db.select().from(skills);
  }

  async getEducation(): Promise<Education[]> {
    return await db.select().from(education);
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const [message] = await db.insert(messages).values(insertMessage).returning();
    return message;
  }

  async createProject(insertProject: typeof projects.$inferInsert): Promise<void> {
    await db.insert(projects).values(insertProject);
  }

  async createExperience(insertExperience: typeof experience.$inferInsert): Promise<void> {
    await db.insert(experience).values(insertExperience);
  }

  async createSkill(insertSkill: typeof skills.$inferInsert): Promise<void> {
    await db.insert(skills).values(insertSkill);
  }

  async createEducation(insertEducation: typeof education.$inferInsert): Promise<void> {
    await db.insert(education).values(insertEducation);
  }
}

export class MemStorage implements IStorage {
  private projects: Project[] = [];
  private experience: Experience[] = [];
  private skills: Skill[] = [];
  private education: Education[] = [];
  private messages: Message[] = [];

  private projectId = 1;
  private experienceId = 1;
  private skillsId = 1;
  private educationId = 1;
  private messageId = 1;

  async getProjects(): Promise<Project[]> {
    return this.projects;
  }

  async getProject(id: number): Promise<Project | undefined> {
    return this.projects.find((p) => p.id === id);
  }

  async getExperience(): Promise<Experience[]> {
    return this.experience.sort((a, b) => (a.order || 0) - (b.order || 0));
  }

  async getSkills(): Promise<Skill[]> {
    return this.skills;
  }

  async getEducation(): Promise<Education[]> {
    return this.education;
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = this.messageId++;
    const message: Message = { ...insertMessage, id, createdAt: new Date() };
    this.messages.push(message);
    return message;
  }

  async createProject(insertProject: typeof projects.$inferInsert): Promise<void> {
    const id = this.projectId++;
    const project: Project = {
      ...insertProject,
      id,
      createdAt: new Date(),
      repoUrl: insertProject.repoUrl ?? null,
      projectUrl: insertProject.projectUrl ?? null,
      tags: insertProject.tags ?? null,
      isFeatured: insertProject.isFeatured ?? false
    };
    this.projects.push(project);
  }

  async createExperience(insertExperience: typeof experience.$inferInsert): Promise<void> {
    const id = this.experienceId++;
    const exp: Experience = { ...insertExperience, id, order: insertExperience.order ?? 0 };
    this.experience.push(exp);
  }

  async createSkill(insertSkill: typeof skills.$inferInsert): Promise<void> {
    const id = this.skillsId++;
    const skill: Skill = { ...insertSkill, id, proficiency: insertSkill.proficiency ?? 100 };
    this.skills.push(skill);
  }

  async createEducation(insertEducation: typeof education.$inferInsert): Promise<void> {
    const id = this.educationId++;
    const edu: Education = { ...insertEducation, id, description: insertEducation.description ?? null };
    this.education.push(edu);
  }
}

export const storage = process.env.DATABASE_URL ? new DatabaseStorage() : new MemStorage();
