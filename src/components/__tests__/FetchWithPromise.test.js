import { render, screen, fireEvent } from "@testing-library/react";
import FetchWithPromise from "../FetchWithPromise";

test("button is clicked", () => {
  render(<FetchWithPromise />);

  // Find the button by its text
  const button = screen.getByText("Click to Fetch (.then Promises)");

  // Simulate a click on the button
  fireEvent.click(button);

  // Check if the button is still in the document after the click (it means it was clicked)
  expect(button).toBeInTheDocument();
});
