import { render, screen, fireEvent } from "@testing-library/react";
import SearchBar from "../components/SearchBar";

test("renders search input", () => {
  render(<SearchBar search="" onSearchChange={() => {}} />);
  expect(screen.getByRole("textbox")).toBeInTheDocument();
});

test("calls onSearchChange when user types", () => {
  const handleChange = jest.fn();
  render(<SearchBar search="" onSearchChange={handleChange} />);
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "react" },
  });
  expect(handleChange).toHaveBeenCalled();
});
