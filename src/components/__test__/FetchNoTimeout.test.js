import { render, screen, fireEvent } from "@testing-library/react";
import FetchNoTimeout from "../FetchNoTimeout";

test("renders button", () => {
  render(<FetchNoTimeout />);
  expect(screen.getByText("Click to Fetch (No Timeout)")).toBeInTheDocument();
});
