import Expense from "../models/expensemodel.js";

export const addExpense = async (req, res) => {
    try {
        const { title, amount, category } = req.body;

        if (!title || !amount || !category) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const expense = await Expense.create({
            title,
            amount,
            category
        });

        res.status(201).json({
            success: true,
            message: "Expense added successfully",
            expense
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export default addExpense;





export const getExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find();

        res.status(200).json({
            success: true,
            count: expenses.length,
            expenses
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};