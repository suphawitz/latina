import { render, screen } from "@testing-library/react";

it("renders home placeholder", () => {
  render(<div>latina-dev</div>);
  expect(screen.getByText("latina-dev")).toBeInTheDocument();
});
