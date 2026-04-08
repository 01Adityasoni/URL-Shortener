import jwt from 'jsonwebtoken';
import { tokenValidationSchema } from '../validations/token.validation.js';
const JWT_SECRET = process.env.JWT_SECRET;

export async function generateToken(payload) {
    const validationResult = await tokenValidationSchema.safeParseAsync(payload);


    if(!validationResult.success){
        throw new Error(validationResult.error.format());
    }

    const payloadValidatedData = validationResult.data;


    const token = jwt.sign(payloadValidatedData, JWT_SECRET);
    return token;
}

export function validateUserToken(token) {
  try{
    const payload = jwt.verify(token, JWT_SECRET);
    return payload;
  }catch(error){
    throw new Error('Invalid token');
  }
}