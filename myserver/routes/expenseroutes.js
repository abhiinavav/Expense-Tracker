import express from 'express';
import { addExpense, getExpenses , deleteExpense } from '../controller/expensecontroller.js';


const router = express.Router();

router.post("/add-expense", addExpense)

router.get("/get-expense", getExpenses)

router.delete("/delete-expense/:id", deleteExpense)

export default router;  

