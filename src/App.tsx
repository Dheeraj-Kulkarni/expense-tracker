import { useState } from "react";
import "./App.css";
import ExpenseList from "./components/ExpenseList";
import ExpenseFilter from "./components/ExpenseFilter";
import ExpenseForm from "./components/ExpenseForm";
import Demo from "./components/Demo";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [expenses, setExpenses] = useState([
    {
      id: 1,
      description: "Coffee",
      amount: 3.5,
      category: "Food",
    },
    {
      id: 2,
      description: "Bus Ticket",
      amount: 2.75,
      category: "Transport",
    },
    {
      id: 3,
      description: "Book",
      amount: 15.0,
      category: "Education",
    },
    {
      id: 4,
      description: "Dinner",
      amount: 20.0,
      category: "Food",
    },
  ]);
  const visibleExpenses = selectedCategory
    ? expenses.filter((expense) => expense.category === selectedCategory)
    : expenses;

  const name = "Noor !!!";
  const [hideEle, setHideEle] = useState(false);

  const handleDemoEvent = (name: string) => {console.log(name); setHideEle(!hideEle)};

  // Removed duplicate setExpenses function to avoid naming conflict with useState setter
  return (
    <>
      <Demo name={name} demoEvent={handleDemoEvent}>
        <p>This is passed from parent</p>
      </Demo>
      <div className="row">
        <div className="col-xxl-6">
          <div
            className=" card p-3 shadow"
            style={{ height: "509px", maxHeight: "509px" }}
          >
            <h1 className="mt-2">Expense Tracker</h1>
            {!hideEle && <ExpenseForm
              onSubmit={(expense) =>
                setExpenses([
                  ...expenses,
                  { ...expense, id: expenses.length + 1 },
                ])
              }
            />}
          </div>
        </div>

        <div className="col-xxl-6">
          <div
            className="card shadow p-3 "
            style={{ height: "509px", maxHeight: "509px" }}
          >
            <div className="w-50">
              <ExpenseFilter
                onFilterChange={(category) => setSelectedCategory(category)}
              />
            </div>
            <ExpenseList
              expenses={visibleExpenses}
              onDelete={(id) =>
                setExpenses(expenses.filter((e) => e.id !== id))
              }
            />
          </div>
        </div>
      </div>
      {/* </div> */}
    </>
  );
}

export default App;
