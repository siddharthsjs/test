import { render, screen } from "@testing-library/react";
import FetchWithTimeout from "../FetchWithTimeout";

test("renders timeout fetch button", () => {
  render(<FetchWithTimeout />);
  expect(
    screen.getByText("Click to Fetch (With Timeout)")
  ).toBeInTheDocument();
});
