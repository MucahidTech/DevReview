import "server-only";
import type { PrismaClient, Question } from "@prisma/client";
import { shuffle } from "@/lib/quiz/shuffle";
import prisma from "@/lib/prisma";
import lydiaQuestions from "@/data/questions/lydia.json";
import type { QuizQuestion } from "@/lib/quiz/types";

export interface CreateQuestionData {
  text: string;
  codeSnippet?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
  difficulty: string;
}

export interface UpdateQuestionData {
  text?: string;
  codeSnippet?: string;
  options?: string[];
  correctAnswer?: number;
  explanation?: string;
  category?: string;
  difficulty?: string;
}

export class QuestionService {
  constructor(private readonly prisma: PrismaClient) {}

  async findById(id: string): Promise<Question | null> {
    return this.prisma.question.findUnique({ where: { id } });
  }

  async findMany(filters?: { category?: string; difficulty?: string }): Promise<Question[]> {
    const where: { category?: string; difficulty?: string } = {};
    if (filters?.category) where.category = filters.category;
    if (filters?.difficulty) where.difficulty = filters.difficulty;

    return this.prisma.question.findMany({
      where: Object.keys(where).length > 0 ? where : undefined,
      orderBy: { createdAt: "desc" },
    });
  }

  async findRandom(count: number, category?: string): Promise<Question[]> {
    const where = category ? { category } : undefined;
    const all = await this.prisma.question.findMany({ where });

    const shuffled = shuffle(all);
    return shuffled.slice(0, Math.min(count, shuffled.length));
  }

  async findRandomWithStatic(count: number, category?: string): Promise<QuizQuestion[]> {
    const filteredStatic = category
      ? lydiaQuestions.filter((q) => q.category === category)
      : lydiaQuestions;

    const where = category ? { category } : undefined;
    const dbQuestions = await this.prisma.question.findMany({ where });

    const allQuestions: QuizQuestion[] = [
      ...filteredStatic.map((q) => ({
        id: q.id,
        text: q.text,
        codeSnippet: q.codeSnippet ?? null,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        category: q.category,
        difficulty: q.difficulty,
      })),
      ...dbQuestions.map((q) => ({
        id: q.id,
        text: q.text,
        codeSnippet: q.codeSnippet,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        category: q.category,
        difficulty: q.difficulty,
      })),
    ];

    const shuffled = shuffle(allQuestions);
    return shuffled.slice(0, Math.min(count, shuffled.length));
  }

  async create(data: CreateQuestionData): Promise<Question> {
    return this.prisma.question.create({ data });
  }

  async update(id: string, data: UpdateQuestionData): Promise<Question> {
    return this.prisma.question.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<Question> {
    return this.prisma.question.delete({ where: { id } });
  }

  async count(filters?: { category?: string; difficulty?: string }): Promise<number> {
    const where: { category?: string; difficulty?: string } = {};
    if (filters?.category) where.category = filters.category;
    if (filters?.difficulty) where.difficulty = filters.difficulty;

    const dbCount = await this.prisma.question.count({
      where: Object.keys(where).length > 0 ? where : undefined,
    });

    const staticCount = filters?.category
      ? lydiaQuestions.filter((q) => q.category === filters.category).length
      : lydiaQuestions.length;

    return dbCount + staticCount;
  }

  async findAll() {
    return this.prisma.question.findMany({ orderBy: { createdAt: "desc" } });
  }
}
export const questionService = new QuestionService(prisma);
