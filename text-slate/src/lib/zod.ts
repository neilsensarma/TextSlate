import {z} from 'zod';

export const createMessageSchema = z.object({
    content: z.string().min(1, "Content cannot be empty"),
    translation: z.string().default(""),
    sentByCurrentUser: z.boolean().default(false),
    createdAt: z.number().default(Date.now),

});

export const createTodoSchema = z.object({
    title: z.string().min(1, "Title cannot be empty"),
    completed: z.boolean().default(false),
});