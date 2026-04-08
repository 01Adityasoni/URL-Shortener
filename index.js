import express from 'express';
import 'dotenv/config';
import userRoutes from './routes/user.routes.js';
import urlRouter from './routes/url.routes.js';
import {authenticationMiddleware} from './middlewares/auth.middleware.js';
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(authenticationMiddleware);


app.get('/', (req, res) => {
  res.send('server is running');
}
); 

app.use('/user' , userRoutes);
app.use(urlRouter);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});  