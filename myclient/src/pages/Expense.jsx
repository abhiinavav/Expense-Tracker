
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Wallet,
  TrendingUp,
  Receipt,
  Plus,
  Utensils,
  Car,
  ShoppingBag,
  HeartPulse,
  Home,
  Gamepad2,
  MoreHorizontal,
  Trash2,
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";

const API = "http://localhost:9000";

const categories = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Health",
  "Entertainment",
  "Other",
];

const categoryIcons = {
  Food: Utensils,
  Transport: Car,
  Shopping: ShoppingBag,
  Bills: Home,
  Health: HeartPulse,
  Entertainment: Gamepad2,
  Other: MoreHorizontal,
};

function Expense()  {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [filter, setFilter] = useState("All");

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/get-expense`);
      setExpenses(response.data.expenses || []);
      setError("");
    } catch (err) {
      setError("Unable to load expenses. Check whether your backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.title.trim() || !form.amount || Number(form.amount) <= 0) {
      setError("Please enter a title and a valid amount.");
      return;
    }

    try {
      setSubmitting(true);

      await axios.post(`${API}/add-expense`, {
        title: form.title.trim(),
        amount: Number(form.amount),
        category: form.category,
      });

      setForm({ title: "", amount: "", category: "Food" });
      setSuccess("Expense added successfully!");
      await fetchExpenses();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add expense.");
    } finally {
      setSubmitting(false);
    }
  };

  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  );

  const currentMonthTotal = expenses
    .filter((expense) => {
      const date = new Date(expense.createdAt);
      const now = new Date();
      return (
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      );
    })
    .reduce((sum, expense) => sum + Number(expense.amount || 0), 0);

  const categoryTotals = categories.map((category) => ({
    name: category,
    amount: expenses
      .filter((expense) => expense.category === category)
      .reduce((sum, expense) => sum + Number(expense.amount || 0), 0),
  }));

  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((expense) => expense.category === filter);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const colors = [
    "bg-orange-100 text-orange-600",
    "bg-blue-100 text-blue-600",
    "bg-purple-100 text-purple-600",
    "bg-emerald-100 text-emerald-600",
    "bg-pink-100 text-pink-600",
    "bg-amber-100 text-amber-600",
    "bg-slate-100 text-slate-600",
  ];


const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this expense?"
  );

  if (!confirmDelete) return;

  try {
    setError("");
    setSuccess("");

    await axios.delete(`${API}/delete-expense/${id}`);

    setSuccess("Expense deleted successfully!");

    await fetchExpenses();

  } catch (err) {
    setError(
      err.response?.data?.message || "Failed to delete expense."
    );
  }
};


  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-800">
      <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r border-slate-200 bg-white p-6 lg:block">
        <div className="mb-12 flex items-center gap-3">
          <div className="rounded-xl bg-orange-500 p-2.5 text-white">
            <Wallet size={23} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            Spend<span className="text-orange-500">Wise.</span>
          </h1>
        </div>

        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
          Workspace
        </p>

        <div className="flex items-center gap-3 rounded-xl bg-orange-50 px-4 py-3 font-semibold text-orange-600">
          <Receipt size={19} />
          Expenses
        </div>

        <div className="absolute bottom-7 left-6 right-6 rounded-2xl bg-slate-900 p-5 text-white">
          <p className="text-sm font-semibold">Manage your money</p>
          <p className="mt-2 text-xs leading-5 text-slate-300">
            Keep track of your daily spending and stay in control.
          </p>
        </div>
      </aside>

      <main className="lg:ml-64">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5 sm:px-8">
          <div>
            <p className="text-sm text-slate-400">Workspace / Overview</p>
            <h2 className="mt-1 text-xl font-bold">Expense Overview</h2>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-sm font-medium text-orange-600">
            <CalendarDays size={16} />
            {new Date().toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric",
            })}
          </div>
        </header>

        <div className="p-5 sm:p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight">
              Your finances, simplified.
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Track your spending and understand where your money goes.
            </p>
          </div>

          {/* Summary cards */}
          <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-2xl bg-slate-900 p-6 text-white shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">Total Expenses</span>
                <Wallet className="text-orange-400" size={22} />
              </div>
              <h3 className="mt-5 text-3xl font-bold">
                {formatCurrency(total)}
              </h3>
              <p className="mt-2 text-xs text-slate-400">
                Across all recorded expenses
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">This Month</span>
                <div className="rounded-xl bg-orange-50 p-2 text-orange-500">
                  <TrendingUp size={20} />
                </div>
              </div>
              <h3 className="mt-5 text-3xl font-bold text-slate-900">
                {formatCurrency(currentMonthTotal)}
              </h3>
              <p className="mt-2 text-xs text-slate-400">
                Spending during the current month
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:col-span-2 xl:col-span-1">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Total Records</span>
                <div className="rounded-xl bg-blue-50 p-2 text-blue-500">
                  <Receipt size={20} />
                </div>
              </div>
              <h3 className="mt-5 text-3xl font-bold text-slate-900">
                {expenses.length}
              </h3>
              <p className="mt-2 text-xs text-slate-400">
                Expenses recorded so far
              </p>
            </div>
          </div>

          <div className="grid items-start gap-7 xl:grid-cols-3">
            {/* Add expense form */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-1">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-orange-100 p-2.5 text-orange-600">
                  <Plus size={20} />
                </div>
                <div>
                  <h3 className="font-bold">Add Expense</h3>
                  <p className="text-xs text-slate-400">
                    Record a new transaction
                  </p>
                </div>
              </div>

              {error && (
                <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}
              {success && (
                <p className="mb-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-600">
                  {success}
                </p>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Expense Title
                  </label>
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="e.g. Grocery shopping"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Amount (₹)
                  </label>
                  <input
                    name="amount"
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={form.amount}
                    onChange={handleChange}
                    placeholder="Enter amount"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Category
                  </label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-3.5 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Plus size={18} />
                  {submitting ? "Adding..." : "Add Expense"}
                </button>
              </form>
            </section>

            {/* Category breakdown */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
              <div className="mb-6">
                <h3 className="font-bold">Spending by Category</h3>
                <p className="mt-1 text-xs text-slate-400">
                  Breakdown of your recorded expenses
                </p>
              </div>

              <div className="space-y-5">
                {categoryTotals
                  .filter((item) => item.amount > 0)
                  .sort((a, b) => b.amount - a.amount)
                  .map((item) => {
                    const Icon = categoryIcons[item.name];
                    const percentage =
                      total > 0 ? (item.amount / total) * 100 : 0;

                    return (
                      <div key={item.name}>
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Icon size={17} className="text-slate-500" />
                            <span className="text-sm font-medium">
                              {item.name}
                            </span>
                          </div>
                          <span className="text-sm font-semibold">
                            {formatCurrency(item.amount)}
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-orange-500 transition-all"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}

                {total === 0 && (
                  <div className="py-10 text-center text-sm text-slate-400">
                    Add your first expense to see the breakdown.
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Recent transactions */}
          <section className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-6">
              <div>
                <h3 className="font-bold">Recent Expenses</h3>
                <p className="mt-1 text-xs text-slate-400">
                  Your latest recorded transactions
                </p>
              </div>

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-orange-400"
              >
                <option value="All">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {loading ? (
              <div className="p-10 text-center text-sm text-slate-400">
                Loading expenses...
              </div>
            ) : filteredExpenses.length === 0 ? (
              <div className="p-10 text-center">
                <div className="mx-auto mb-3 w-fit rounded-full bg-orange-50 p-4 text-orange-500">
                  <Receipt size={25} />
                </div>
                <h4 className="font-semibold">No expenses found</h4>
                <p className="mt-1 text-sm text-slate-400">
                  Add an expense to see it here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left">
                  <thead>
                    <tr className="bg-slate-50 text-xs uppercase tracking-wider text-slate-400">
                      <th className="px-6 py-4 font-semibold">Expense</th>
                      <th className="px-6 py-4 font-semibold">Category</th>
                      <th className="px-6 py-4 font-semibold">Date</th>
                      <th className="px-6 py-4 text-right font-semibold">
                        Amount
                      </th>
                      <th className="px-6 py-4 text-center font-semibold">
                      Action
                    </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredExpenses.map((expense, index) => {
                      const Icon = categoryIcons[expense.category] || MoreHorizontal;

                      return (
                        <tr
                          key={expense._id}
                          className="border-t border-slate-100 transition hover:bg-slate-50"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div
                                className={`rounded-xl p-2.5 ${colors[index % colors.length]}`}
                              >
                                <Icon size={18} />
                              </div>
                              <span className="text-sm font-semibold">
                                {expense.title}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                              {expense.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-500">
                            {expense.createdAt
                              ? new Date(expense.createdAt).toLocaleDateString(
                                  "en-IN",
                                  {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                  }
                                )
                              : "—"}
                          </td>
                          <td className="px-6 py-4 text-right text-sm font-bold text-slate-900">
                            {formatCurrency(Number(expense.amount))}
                          </td>
                          
                          <td className="px-6 py-4 text-center">
                            <button
                              onClick={() => handleDelete(expense._id)}
                              className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 hover:text-red-700"
                              title="Delete expense"
                            >
                              <Trash2 size={18} />
                            </button>
                          </td>

                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <footer className="py-8 text-center text-xs text-slate-400">
            SpendWise · Manage your expenses with confidence
          </footer>
        </div>
      </main>
    </div>
  );
}

export default Expense;
