import express from 'express';
import { shortenPostRequestSchema } from '../validations/request.validation.js';
import {db} from '../db/index.js';
import {urlsTable} from '../models/url.model.js';
import { nanoid } from 'nanoid';
import { authenticationMiddleware, ensureAuthenticated } from '../middlewares/auth.middleware.js';



const router = express.Router();

router.post('/shorten', ensureAuthenticated, async function (req, res) {
    const userId = req.user.id;

    const validationResult = await shortenPostRequestSchema.safeParseAsync(req.body);
    if (!validationResult.success) {
        return res.status(400).json({ error: validationResult.error.format()});
    }

    const {  url  , code } = validationResult.data;

    const shortCode = code ?? nanoid(6);

    const [result] = await db.insert(urlsTable).values({
        shortCode,
        targetURL: url,
        userId: userId,
    }).returning({id: urlsTable.id, shortCode: urlsTable.shortCode, targetURL: urlsTable.targetURL});

    return  res.status(201).json({id: result.id, shortCode: result.shortCode, targetURL: result.targetURL});

});










 
export default router;

