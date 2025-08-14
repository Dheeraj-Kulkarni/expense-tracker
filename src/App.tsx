import { useState } from "react";
import "./App.css";
import ExpenseList from "./components/ExpenseList";
import ExpenseFilter from "./components/ExpenseFilter";
import ExpenseForm from "./components/ExpenseForm";
import Demo from "./components/Demo";
import { Link, Navigate, Outlet, Route, Routes } from "react-router-dom";
import About from "./components/About";
import NotFound from "./components/NotFound";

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
  const [loggedIn, setLoggedIn] = useState(false);

  const handleDemoEvent = (name: string) => {
    console.log(name);
    setHideEle(!hideEle);
  };

  const DemoLayout = () => (
    <div>
      <h3>Settings</h3>
      <nav>
        <ul>
          <li>
            <Link to="/dashboard/settings/profile">Profile</Link>
          </li>
          <li>
            <Link to="/demo/123">Second Component</Link>
          </li>
        </ul>
      </nav>
      <hr />
      <Outlet /> {/* Renders nested settings routes */}
    </div>
  );

  const ProtectedRoutes = () => {
    if (!loggedIn) {
      return <Navigate to="/about" />;
    }
    <div>
      <h3>Settings</h3>
      <nav>
        <ul>
          <li>
            <Link to="/dashboard/settings/profile">Profile</Link>
          </li>
          <li>
            <Link to="/demo/123">Second Component</Link>
          </li>
        </ul>
      </nav>
      <hr />

      {loggedIn && <Outlet />}
    </div>;
  };

  // Removed duplicate setExpenses function to avoid naming conflict with useState setter
  return (
    <>
      <div>
        <nav>
          <Link to="/">Home</Link> | <Link to="/demo">Demo</Link> |
          <Link to="/about">About</Link> |
          <Link to="/protected/profile">Profile</Link>
        </nav>
        <Routes>
          <Route path="/demo" element={<DemoLayout />}>
            <Route
              index
              element={
                <Demo name={name} demoEvent={handleDemoEvent}>
                  <p>This is passed from parent</p>
                </Demo>
              }
            />
            <Route
              path="/demo/123"
              element={<div> This is second component </div>}
            />
          </Route>
          <Route path="/about" element={<About />} />
          <Route path="/protected" element={<ProtectedRoutes />}>
            <Route path="profile" element={<div>Profile Settings</div>} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <div className="row">
        <div className="col-xxl-6">
          <div
            className=" card p-3 shadow"
            style={{ height: "509px", maxHeight: "509px" }}
          >
            <h1 className="mt-2">Expense Tracker</h1>
            {!hideEle && (
              <ExpenseForm
                onSubmit={(expense) =>
                  setExpenses([
                    ...expenses,
                    { ...expense, id: expenses.length + 1 },
                  ])
                }
              />
            )}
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
    </>
  );
}

export default App;
