import express from 'express';
import { addExpense, getExpenses } from '../controller/expensecontroller.js';


const router = express.Router();

router.post("/add-expense", addExpense)

router.get("/get-expense", getExpenses)

export default router;  

