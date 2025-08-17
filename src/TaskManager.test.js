import { render, screen, fireEvent, within } from "@testing-library/react";
import TaskManager from "./TaskManager";

const typeTitle = (text) => {
  const input = screen.getByLabelText("Task Title");
  fireEvent.change(input, { target: { value: text } });
  return input;
};

describe("TaskManager", () => {
  // Normal cases
  test("adds a task with the user-provided title", () => {
    render(<TaskManager />);
    typeTitle("Do dishes");
    fireEvent.click(screen.getByRole("button", { name: /add/i }));
    const items = screen.getAllByRole("listitem");
    expect(items.length).toBe(1);
    expect(screen.getByText("Do dishes")).toBeInTheDocument();
  });

  test("newly added task is not completed initially", () => {
    render(<TaskManager />);
    typeTitle("Laundry");
    fireEvent.click(screen.getByRole("button", { name: /add/i }));
    const item = screen.getAllByRole("listitem")[0];
    const span = within(item).getByText("Laundry");
    expect(span).toHaveStyle("text-decoration: none");
    // button should read Complete
    expect(within(item).getByRole("button", { name: /complete/i })).toBeInTheDocument();
  });

  test("toggles completion for a task", () => {
    render(<TaskManager />);
    typeTitle("Read book");
    fireEvent.click(screen.getByRole("button", { name: /add/i }));
    const item = screen.getAllByRole("listitem")[0];

    fireEvent.click(within(item).getByRole("button", { name: /complete/i }));
    const span = within(item).getByText("Read book");
    expect(span).toHaveStyle("text-decoration: line-through");
    // button flips to Undo
    expect(within(item).getByRole("button", { name: /undo/i })).toBeInTheDocument();
  });

  // Edge cases
  test("prevent adding empty or whitespace-only titles (button disabled)", () => {
    render(<TaskManager />);
    // Button disabled when input empty
    expect(screen.getByRole("button", { name: /add/i })).toBeDisabled();

    // Button disabled for whitespace-only
    typeTitle("   ");
    expect(screen.getByRole("button", { name: /add/i })).toBeDisabled();

    // Clicking shouldn't add anything
    fireEvent.click(screen.getByRole("button", { name: /add/i }));
    expect(screen.queryAllByRole("listitem").length).toBe(0);
  });

  test("adding two tasks with the same title creates two separate items (unique ids)", () => {
    render(<TaskManager />);
    typeTitle("Call mom");
    fireEvent.click(screen.getByRole("button", { name: /add/i }));
    typeTitle("Call mom");
    fireEvent.click(screen.getByRole("button", { name: /add/i }));

    const items = screen.getAllByRole("listitem");
    expect(items.length).toBe(2);
    // both titles visible
    expect(screen.getAllByText("Call mom").length).toBe(2);
  });

  test("toggling one task does not affect another", () => {
    render(<TaskManager />);
    typeTitle("Task A");
    fireEvent.click(screen.getByRole("button", { name: /add/i }));
    typeTitle("Task B");
    fireEvent.click(screen.getByRole("button", { name: /add/i }));

    const items = screen.getAllByRole("listitem");
    const [itemA, itemB] = items;

    // Toggle A only
    fireEvent.click(within(itemA).getByRole("button", { name: /complete/i }));

    const spanA = within(itemA).getByText("Task A");
    const spanB = within(itemB).getByText("Task B");
    expect(spanA).toHaveStyle("text-decoration: line-through");
    expect(spanB).toHaveStyle("text-decoration: none");
  });
});
