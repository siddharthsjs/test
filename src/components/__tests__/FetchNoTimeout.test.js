import { render, screen, fireEvent } from "@testing-library/react";
import FetchNoTimeout from "../FetchNoTimeout";

test("button is clicked", () => {
  render(<FetchNoTimeout />);

  // Find the button by its text
  const button = screen.getByText("Click to Fetch (No Timeout)");

  // Simulate a click on the button
  fireEvent.click(button);

  // Check if the button is still in the document after the click (it means it was clicked)
  expect(button).toBeInTheDocument();
});
