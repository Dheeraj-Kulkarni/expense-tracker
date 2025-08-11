interface Expense {
  id?: number;
  description: string;
  amount: number;
  category: string;
  onDelete?: () => void;
  onEdit?: () => void;
}
interface Props {
  expenses: Expense[];
  onDelete: (id?: number) => void;
}
const ExpenseList = ({ expenses, onDelete }: Props) => {
  if (expenses.length === 0) {
    return <div className="alert alert-info">No expenses found.</div>;
  }
  return (
    <div>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Description</th>
            <th>Amount</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense: Expense) => (
            <tr key={expense.id}>
              <td>{expense.description ?? "--"}</td>
              <td>{expense.amount ?? "--"}</td>
              <td>{expense.category ?? "--"}</td>
              <td>
                <button
                  className="btn btn-outline-danger"
                  onClick={() => onDelete(expense.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td>Total</td>
            <td>
              $
              {expenses
                .reduce((acc, expense) => expense.amount + acc, 0)
                .toFixed(2)}
            </td>
            <td></td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default ExpenseList;
