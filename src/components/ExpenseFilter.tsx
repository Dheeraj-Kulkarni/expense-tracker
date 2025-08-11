import categories from "../categories";
interface ExpenseFilterProps {
  category?: string;
  onFilterChange: (category: string) => void;
}

const ExpenseFilter = ({ onFilterChange }: ExpenseFilterProps) => {
  return (
    <select
      className="form-select mb-3"
      onChange={(e) => onFilterChange(e.target.value)}
      defaultValue=""
    >
      <option value="">All categories</option>
      {categories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  );
};

export default ExpenseFilter;
