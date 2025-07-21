import { userInfo } from "os";
import {mutation, query} from "./_generated/server";
import { v } from "convex/values";
export const getMessages = query({
    handler: async (ctx) => {
        const messages = await ctx.db
        .query("messages")
        .collect();
        return messages.reverse();
    }
})

export const getMessagesById = query({
    args: {
        user: v.id("people"),
    },
    handler: async (ctx, args) => {
        const finalMessages = await ctx.db
        .query("messages")
        .withIndex("by_user", (q) => q.eq("user", args.user)) // ✅ use args.user
        .collect();

        return finalMessages;    
    },
});

export const getLastMessageById = query({
    args: {
        user: v.id("people"),
    },
    handler: async (ctx, args) => {
        const finalMessages = await ctx.db
        .query("messages")
        .withIndex("by_user", (q) => q.eq("user", args.user)) // ✅ use args.user
        .collect();

        if (finalMessages.length === 0) return null;

        return finalMessages[finalMessages.length - 1];    
    },
});

export const sendMessage = mutation({
    args: {
        user: v.id("people"),
        content: v.string(),
        sentByCurrentUser: v.boolean(),
        translation: v.string(),
        createdAt: v.number(),
        tone: v.string()
    },

    handler: async (ctx, args) => {
        await ctx.db.insert("messages", {
            user: args.user,
            content: args.content,
            createdAt: args.createdAt,
            sentByCurrentUser: args.sentByCurrentUser,
            translation: args.translation,
            tone: args.tone
        });
    }
})
