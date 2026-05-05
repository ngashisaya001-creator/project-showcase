import { render, screen, fireEvent } from "@testing-library/react";
import ProjectForm from "../components/ProjectForm";

test("renders form inputs", () => {
  render(<ProjectForm onAddProject={() => {}} />);
  expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
});

test("calls onAddProject when form is submitted", () => {
  const handleAdd = jest.fn();
  render(<ProjectForm onAddProject={handleAdd} />);
  fireEvent.change(screen.getByLabelText(/title/i), {
    target: { value: "New Project" },
  });
  fireEvent.click(screen.getByRole("button", { name: /add project/i }));
  expect(handleAdd).toHaveBeenCalled();
});
