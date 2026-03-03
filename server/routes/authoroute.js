import express from "express";

import { register } from "../controller/authoController.js";
import { login } from "../controller/authoController.js"; 
import { logout } from "../controller/authoController.js";
const  authroutes = express.Router();

authroutes.post('/register',register);
authroutes.post('/login',login);
authroutes.post('/logout',logout); 



export default authroutes;