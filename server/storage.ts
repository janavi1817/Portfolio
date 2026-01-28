import { db } from "./db";
import { 
  projects, experience, skills, education, messages,
  type InsertMessage
} from "@shared/schema";

export interface IStorage {
  // Projects
  getProjects(): Promise<typeof projects.$inferSelect[]>;
  getProject(id: number): Promise<typeof projects.$inferSelect | undefined>;
  
  // Experience
  getExperience(): Promise<typeof experience.$inferSelect[]>;
  
  // Skills
  getSkills(): Promise<typeof skills.$inferSelect[]>;
  
  // Education
  getEducation(): Promise<typeof education.$inferSelect[]>;
  
  // Messages
  createMessage(message: InsertMessage): Promise<typeof messages.$inferSelect>;
  
  // Seeding support
  createProject(project: typeof projects.$inferInsert): Promise<void>;
  createExperience(exp: typeof experience.$inferInsert): Promise<void>;
  createSkill(skill: typeof skills.$inferInsert): Promise<void>;
  createEducation(edu: typeof education.$inferInsert): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getProjects() {
    return await db.select().from(projects).orderBy(projects.id);
  }

  async getProject(id: number) {
    const [project] = await db.select().from(projects).where({ id } as any);
    return project;
  }

  async getExperience() {
    return await db.select().from(experience).orderBy(experience.order);
  }

  async getSkills() {
    return await db.select().from(skills);
  }

  async getEducation() {
    return await db.select().from(education);
  }

  async createMessage(insertMessage: InsertMessage) {
    const [message] = await db.insert(messages).values(insertMessage).returning();
    return message;
  }

  // Seeding methods
  async createProject(insertProject: typeof projects.$inferInsert) {
    await db.insert(projects).values(insertProject);
  }
  async createExperience(insertExperience: typeof experience.$inferInsert) {
    await db.insert(experience).values(insertExperience);
  }
  async createSkill(insertSkill: typeof skills.$inferInsert) {
    await db.insert(skills).values(insertSkill);
  }
  async createEducation(insertEducation: typeof education.$inferInsert) {
    await db.insert(education).values(insertEducation);
  }
}

export const storage = new DatabaseStorage();
