import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    
    messages: defineTable({
        createdAt: v.number(),
        user: v.id("people"),
        content: v.string(),
        sentByCurrentUser: v.boolean(),
        translation: v.string(),
        tone: v.string()
    }).index("by_user", ["user"]),
    people: defineTable({
        name: v.string(),
        completed: v.boolean(),
        language: v.string(),
        tokenIdentifier: v.string(),
        bio: v.string(),
        imageUrl: v.optional(v.string())
  }).index("by_token", ["tokenIdentifier"]),
    todo: defineTable({
        title: v.string(),
        completed: v.boolean(),
    })
});