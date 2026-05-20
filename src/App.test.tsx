import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche le titre du forum citoyen", () => {
  render(<App />);
  const heading = screen.getByText(/La voix citoyenne/i);
  expect(heading).toBeInTheDocument();
});
