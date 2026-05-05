import { render, screen } from "@testing-library/react";
import ProjectList from "../components/ProjectList";

const mockProjects = [
  { id: 1, title: "Project One", description: "Desc one", technologies: "React" },
  { id: 2, title: "Project Two", description: "Desc two", technologies: "CSS" },
];

test("renders all projects", () => {
  render(<ProjectList projects={mockProjects} />);
  expect(screen.getByText("Project One")).toBeInTheDocument();
  expect(screen.getByText("Project Two")).toBeInTheDocument();
});

test("renders empty message when no projects", () => {
  render(<ProjectList projects={[]} />);
  expect(screen.getByText(/no projects/i)).toBeInTheDocument();
});
