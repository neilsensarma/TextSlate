import {mutation, query} from "./_generated/server";
import { v } from "convex/values";
export const getTodos = query({
    handler: async (ctx) => {
        const todos = await ctx.db
        .query("todo")
        .collect();
        return todos.reverse();
    }
})

export const createTodo = mutation({
    args: {
        title: v.string(),
        completed: v.boolean(),
    },
    handler: async (ctx, args) => {
        return ctx.db.insert("todo", {
            title: args.title,
            completed: args.completed,
        })
    }
})