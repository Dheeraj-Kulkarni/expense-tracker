import { useEffect, useId } from "react";
import { useTheme } from "../context/ThemeContext";

interface Props {
  label: string;
  type?: string;
  register: any;
  errors: string | undefined;
}

export default function FormInput({
  label,
  type = "text",
  register,
  errors,
}: Props) {
  const inputId = useId();
  const { theme } = useTheme();

  useEffect(() => {
    console.log("FormInput Component Update.");
  }, [errors]);

  return (
    <div className="mb-3">
      <p>{theme}</p>
      <label htmlFor={inputId} className="form-label">
        {label}
      </label>
      <input
        {...register()}
        id={inputId}
        type={type}
        className="form-control"
      />
      {errors && <div className="text-danger mt-1">{errors}</div>}
    </div>
  );
}
