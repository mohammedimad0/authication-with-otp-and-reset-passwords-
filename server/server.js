import express from 'express';
import cors  from 'cors';
import 'dotenv/config';
import cookieparser from 'cookie-parser';
import connectDB from './config/mangodb.js';

import authroutes from './routes/authoroute.js';
const app= express();

const port=process.env.PORT || 5000;
connectDB();

app.use(express.json()); // all data will be in json format
app.use(cookieparser()); // to read cookies
app.use(cors({credentials:true})); // to allow cross-origin requests with credentials (cookies, authorization headers, etc.)
 app.get('/',(req,res)=>{
  res.send('Hello World');
});


// api end points 
app.use('/api/auth',authroutes); // all auth routes will be prefixed with /api/auth/register, /api/auth/login, /api/auth/logout

app.listen(port,()=>{
  console.log(`Server is running on port ${port}`);
})