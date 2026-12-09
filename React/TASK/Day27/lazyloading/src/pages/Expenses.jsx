import { useState, useEffect, useMemo } from "react";

const Expenses = () => {

    const [expenses, setExpenses] = useState(() => {

        const saved = localStorage.getItem("expenses");

        return saved ? JSON.parse(saved) : [];

    });

    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState("");

    const [month, setMonth] = useState("");

    useEffect(() => {

        localStorage.setItem(
            "expenses",
            JSON.stringify(expenses)
        );

    }, [expenses]);

    const addExpense = () => {

        if (!name || !amount || !date || Number(amount) <= 0) {
            alert("Please enter valid expense details");
            return;
        }

        const newExpense = {
            id: Date.now(),
            name,
            amount: Number(amount),
            date
        };

        setExpenses([...expenses, newExpense]);

        setName("");
        setAmount("");
        setDate("");
    };

    const deleteExpense = (id) => {

        setExpenses(expenses.filter(item => item.id !== id));

    };

    const filteredExpenses = useMemo(() => {

        return expenses.filter(item => {

            return month === "" || item.date.startsWith(month);

        });

    }, [expenses, month]);

    const totalAmount = useMemo(() => {

        return filteredExpenses.reduce(
            (total, item) => total + item.amount, 0
        );

    }, [filteredExpenses]);

    const expenseCount = useMemo(() => {

        return filteredExpenses.length;

    }, [filteredExpenses]);

    return (

        <div className="p-8">

            <h1 className="text-2xl font-bold mb-5">
                Expense Tracker
            </h1>

            <div className="flex flex-wrap gap-3 mb-5">

                <input
                    type="text"
                    placeholder="Expense name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="border p-2 rounded"
                />

                <input
                    type="number"
                    placeholder="Amount"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    className="border p-2 rounded"
                />

                <input
                    type="date"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="border p-2 rounded"
                />

                <button
                    onClick={addExpense}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Add Expense
                </button>

            </div>

            <div className="mb-5">

                <label className="mr-3">Filter by Month:</label>

                <input
                    type="month"
                    value={month}
                    onChange={e => setMonth(e.target.value)}
                    className="border p-2 rounded"
                />

            </div>

            <div className="flex gap-8 mb-5">

                <h3>
                    Total Expenses: {expenseCount}
                </h3>

                <h3>
                    Total Amount: ₹{totalAmount.toFixed(2)}
                </h3>

            </div>

            {filteredExpenses.length === 0 ? (

                <p>No expenses found</p>

            ) : (

                filteredExpenses.map(item => (

                    <div
                        key={item.id}
                        className="border p-4 rounded mb-3 flex justify-between items-center"
                    >

                        <div>

                            <h3 className="font-bold">
                                {item.name}
                            </h3>

                            <p>₹{item.amount}</p>

                            <p>{item.date}</p>

                        </div>

                        <button
                            onClick={() => deleteExpense(item.id)}
                            className="bg-red-500 text-white px-4 py-2 rounded"
                        >
                            Delete
                        </button>

                    </div>

                ))

            )}

        </div>
    );
};

export default Expenses;