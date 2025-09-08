import mongoose from 'mongoose';
import express from 'express'; 
import dotenv from 'dotenv';
import userRouter from './routes/userRoute.js'
import customerRouter from './routes/customerRoute.js'
import caseRouter from './routes/caseRouter.js'

const app = express();

app.use(express.json());
dotenv.config();

app.use('/api/user',userRouter)
app.use('/api/customers',customerRouter)
app.use('/api/cases', caseRouter);


mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('connected to database');
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
  });

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`server started on port ${port}`);
});
