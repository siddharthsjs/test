import { render, screen } from "@testing-library/react";
import FetchWithPromise from "../FetchWithPromise";

test("renders promise fetch button", () => {
  render(<FetchWithPromise />);
  expect(
    screen.getByText("Click to Fetch (.then Promises)")
  ).toBeInTheDocument();
});
