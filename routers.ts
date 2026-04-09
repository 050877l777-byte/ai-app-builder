import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { generateAppFromPrompt, generateChatResponse } from "./gemini";
import { nanoid } from "nanoid";

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Projects CRUD
  projects: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return db.getProjectsByUserId(ctx.user.id);
    }),

    get: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getProjectById(input.id);
      }),

    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        description: z.string().optional(),
        templateId: z.number().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const result = await db.createProject({
          userId: ctx.user.id,
          name: input.name,
          description: input.description,
          templateId: input.templateId,
          config: JSON.stringify({
            theme: "dark",
            colors: {
              primary: "#D7FF00",
              secondary: "#1a1a1a",
              background: "#000000",
              foreground: "#ffffff",
            },
          }),
          pages: JSON.stringify([]),
          components: JSON.stringify([]),
          layout: JSON.stringify({}),
          status: "draft",
        });
        return result;
      }),

    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        description: z.string().optional(),
        config: z.any().optional(),
        pages: z.any().optional(),
        components: z.any().optional(),
        layout: z.any().optional(),
        status: z.enum(["draft", "published", "archived"]).optional(),
      }))
      .mutation(async ({ input }) => {
        const updateData: Record<string, any> = {};
        if (input.name !== undefined) updateData.name = input.name;
        if (input.description !== undefined) updateData.description = input.description;
        if (input.config !== undefined) updateData.config = JSON.stringify(input.config);
        if (input.pages !== undefined) updateData.pages = JSON.stringify(input.pages);
        if (input.components !== undefined) updateData.components = JSON.stringify(input.components);
        if (input.layout !== undefined) updateData.layout = JSON.stringify(input.layout);
        if (input.status !== undefined) updateData.status = input.status;

        return db.updateProject(input.id, updateData);
      }),

    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return db.deleteProject(input.id);
      }),

    duplicate: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const project = await db.getProjectById(input.id);
        if (!project) throw new Error("Project not found");

        const result = await db.createProject({
          userId: ctx.user.id,
          name: `${project.name} (Copy)`,
          description: project.description,
          templateId: project.templateId,
          config: project.config,
          pages: project.pages,
          components: project.components,
          layout: project.layout,
          status: "draft",
        });
        return result;
      }),
  }),

  // Messages
  messages: router({
    list: protectedProcedure
      .input(z.object({ projectId: z.number() }))
      .query(async ({ input }) => {
        const msgs = await db.getMessagesByProjectId(input.projectId);
        return msgs.map(msg => ({
          ...msg,
          metadata: msg.metadata ? JSON.parse(msg.metadata) : null,
        }));
      }),

    create: protectedProcedure
      .input(z.object({
        projectId: z.number(),
        role: z.enum(["user", "assistant", "system"]),
        content: z.string(),
      }))
      .mutation(async ({ input }) => {
        return db.createMessage({
          projectId: input.projectId,
          role: input.role,
          content: input.content,
        });
      }),

    generateResponse: protectedProcedure
      .input(z.object({
        projectId: z.number(),
        userMessage: z.string(),
      }))
      .mutation(async ({ input }) => {
        // Get project context
        const project = await db.getProjectById(input.projectId);
        if (!project) throw new Error("Project not found");

        // Generate response using Nvidia NIM
        const response = await generateChatResponse(
          input.userMessage,
          `Project: ${project.name}, Config: ${project.config}`
        );

        // Save assistant message
        await db.createMessage({
          projectId: input.projectId,
          role: "assistant",
          content: response,
        });

        return { content: response };
      }),
  }),

  // AI Generation
  ai: router({
    generateApp: protectedProcedure
      .input(z.object({
        prompt: z.string(),
        projectName: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const result = await generateAppFromPrompt({
          prompt: input.prompt,
          projectName: input.projectName,
        });
        return result;
      }),
  }),

  // Templates
  templates: router({
    list: publicProcedure.query(async () => {
      return db.getAllTemplates();
    }),

    get: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getTemplateById(input.id);
      }),

    byCategory: publicProcedure
      .input(z.object({ category: z.string() }))
      .query(async ({ input }) => {
        return db.getTemplatesByCategory(input.category);
      }),
  }),

  // Deployments
  deployments: router({
    list: protectedProcedure
      .input(z.object({ projectId: z.number() }))
      .query(async ({ input }) => {
        return db.getDeploymentsByProjectId(input.projectId);
      }),

    create: protectedProcedure
      .input(z.object({
        projectId: z.number(),
      }))
      .mutation(async ({ input }) => {
        const deploymentKey = nanoid();
        const url = `https://deploy.manus.space/${deploymentKey}`;

        const result = await db.createDeployment({
          projectId: input.projectId,
          url,
          deploymentKey,
          status: "active",
          metadata: JSON.stringify({
            deployedAt: new Date().toISOString(),
          }),
        });

        return { url, deploymentKey };
      }),

    updateStatus: protectedProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(["pending", "active", "failed"]),
      }))
      .mutation(async ({ input }) => {
        return db.updateDeployment(input.id, { status: input.status });
      }),
  }),
});

export type AppRouter = typeof appRouter;
