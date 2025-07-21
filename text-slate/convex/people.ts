import {mutation, query} from "./_generated/server";
import { v } from "convex/values";
export const getPeople = query({
    handler: async (ctx) => {
        const people = await ctx.db
        .query("people")
        .collect();
        return people.reverse();
    }
})

export const getUserById = query({
  args: {
    id: v.id("people"), // validates that this is a valid Convex ID
  },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.id);

    return user;
  },
});

export const createPeople = mutation({
    args: {
        name: v.string(),
        completed: v.boolean(),
        language: v.string(),
        tokenIdentifier: v.string(),
    },
    handler: async (ctx, args) => {
        return ctx.db.insert("people", {
            name: args.name,
            completed: args.completed,
            language: args.language,
            tokenIdentifier: args.tokenIdentifier,
            bio: "A random person in the city who likes flowers and is curious to learn more about the user"
        })
    }
})