import express from 'express';
import {db } from '../db/index.js';
import {usersTable} from "../models/user.model.js";
import { signupPostRequestSchema , loginPostRequestSchema } from '../validations/request.validation.js';
import { hashPasswordWithSalt } from '../utils/hash.js';
import { generateToken } from '../utils/token.js';
import { getUserByEmail } from '../services/user.service.js';
const router = express.Router();

router.get('/', (req, res) => {
    res.json({message: 'User routes working'});
});


// create new user route 


router.post('/signup', async (req, res) => {
    const validationResult = await signupPostRequestSchema.safeParse(req.body);

    if(validationResult.error){
        return res.status(400).json({message: 'Invalid request body', errors: validationResult.error.format()});
    }

    const {email, password, firstName, lastName} = validationResult.data;



    const existingUser = await getUserByEmail(email);

        if(existingUser){
        return res.status(400).json({message: 'User with this email already exists'});
    }

    const {salt, password: hashedPassword} = hashPasswordWithSalt(password);

    const newUser = await db.insert(usersTable).values({
        email,
        salt,
        password: hashedPassword,
        firstName,
        lastName
    }).returning({id: usersTable.id, email: usersTable.email, firstName: usersTable.firstName, lastName: usersTable.lastName});

    const user = newUser[0];
    res.status(201).json({data: { userId: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName}});


});


// loggin route 

router.post('/login' , async (req, res) => {
    const validationResult = await loginPostRequestSchema.safeParseAsync(req.body);
    if(validationResult.error){
        return res.status(400).json({message: 'Invalid request body', errors: validationResult.error.format()});
    }
    const {email , password} = validationResult.data;

    const user = await getUserByEmail(email);

    if(!user){
        return res.status(400).json({message: 'Invalid email or password'});
    }

    const { password: hashedPassword} = hashPasswordWithSalt(password, user.salt);
    if(hashedPassword !== user.password){
        return res.status(400).json({message: 'Incorrect  password'});
    }

    const token = await generateToken({id: user.id});

    return res.json({message: 'Login successful', token});
});


export default router;
