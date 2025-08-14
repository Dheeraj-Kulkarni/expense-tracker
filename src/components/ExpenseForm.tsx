import { z } from "zod";
import categories from "../categories";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "./FormInput";
import { useEffect } from "react";

interface ExpenseFormProps {
  onSubmit: (data: ExpenseFormdata) => void;
}
const schema = z.object({
  description: z
    .string()
    .min(3, "Description should be atleast 3 characters")
    .max(25, "Description should not exceed 25 characters"),
  amount: z
    .number("Amount is required")
    .min(0.01, "Amount must be greater than zero")
    .max(10000, "Amount must be less than 10000"),
  category: z.enum(categories),
});
type ExpenseFormdata = z.infer<typeof schema>;
const ExpenseForm = ({ onSubmit }: ExpenseFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ExpenseFormdata>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  useEffect(() => {
    console.log("Component Init.");
  }, []);

  useEffect(() => {
    console.log("Component Update.");
  }, [errors.description]);

  useEffect(() => {
    return () => {
      console.log("Component Unmount.");
      // Cleanup logic if needed
    }
  }, []);

  return (
    <>
      <form
        onSubmit={handleSubmit((data) => {
          onSubmit(data);
          reset(); // Reset the form after submission
        })}
      >
        <FormInput
          type="text"
          label="Description"
          register={() => register("description")}
          errors={errors.description ? errors.description.message : ""}
        />
        <FormInput
          type="number"
          label="Amount"
          register={() => register("amount", { valueAsNumber: true })}
          errors={errors.amount ? errors.amount.message : ""}
        />
        <div className="mb-3">
          <label htmlFor="category" className="form-label">
            Category
          </label>
          <select
            {...register("category")}
            name="category"
            id="category"
            className="form-select"
          >
            <option value=""></option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <div className="text-danger mt-1">{errors.category.message}</div>
          )}
        </div>
        <button className="btn btn-primary mt-3">Submit</button>
      </form>
    </>
  );
};

export default ExpenseForm;
