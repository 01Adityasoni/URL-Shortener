import { z } from 'zod';

export const signupPostRequestSchema = z.object({
    firstName: z.string(),
    lastName: z.string().optional(),
    email: z.string().email(),
    password: z.string().min(6),
});


export const loginPostRequestSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});