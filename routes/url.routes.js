import express from 'express';
import { shortenPostRequestSchema } from '../validations/request.validation.js';
import {db} from '../db/index.js';
import {urlsTable} from '../models/url.model.js';
import { nanoid } from 'nanoid';
import { authenticationMiddleware, ensureAuthenticated } from '../middlewares/auth.middleware.js';
import { eq , and  } from 'drizzle-orm';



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


// get all urls for a user
router.get('/my-urls', ensureAuthenticated, async function (req, res) {
    const codes = await db.select().from(urlsTable).where(eq(urlsTable.userId, req.user.id));
    return res.json(codes);
});


// delete a url 

router.delete('/:id' , ensureAuthenticated, async function (req, res) {
    const id = req.params.id;
   await db.delete(urlsTable).where(and(eq(urlsTable.id , id) , eq(urlsTable.userId, req.user.id)));

    return res.status(204).json({deleted: true});

});
// get route 
router.get('/:shortCode', async function (req, res) {
    const code = req.params.shortCode;
    const [result] = await db.select({
        targetURL: urlsTable.targetURL
    }).from(urlsTable).where(eq(urlsTable.shortCode, code));

    if(!result){
        return res.status(404).json({error: 'Short code not found'});
    }

    return res.redirect(result.targetURL);
});


export default router;

