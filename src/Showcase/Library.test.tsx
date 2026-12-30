import { render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import * as components from "../index";
import { examples, snippet } from "./Examples";
import { Library } from "./Library.stories";

const initial = { theme: "gk-theme-genesis", personality: "none", density: "comfortable" };

describe("Component explorer", () => {
  it("covers every public component and includes its imports", () => {
    expect(examples.map(({ name }) => name).sort()).toEqual(Object.keys(components).sort());
    for (const example of examples) {
      const code = snippet(example);
      expect(code).toContain(`import { ${example.name}`);
      expect(code).toContain('import "genesiskit/styles.css"');
      expect(code).toContain(`<${example.name}`);
    }
  });

  it("filters, clears an empty result, and returns focus after viewing code", async () => {
    const user = userEvent.setup();
    render(<Library initial={initial} />);
    await user.click(screen.getByRole("button", { name: "Forms" }));
    await user.keyboard("/radio group");
    expect(screen.getByRole("searchbox")).toHaveFocus();
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1);
    await user.keyboard("zzz");
    await user.click(screen.getByRole("button", { name: "Clear filters" }));
    const view = screen.getByRole("button", { name: "View Dialog code" });
    await user.click(view);
    expect(screen.getByRole("dialog")).toHaveTextContent("useState(false)");
    await user.keyboard("{Escape}");
    expect(view).toHaveFocus();
  });

  it("applies local theme and density to the dialog and the catalog", async () => {
    const user = userEvent.setup();
    render(<Library initial={initial} />);
    await user.click(screen.getByRole("button", { name: "Customize" }));
    const modal = screen.getByRole("dialog");
    await user.click(within(modal).getByRole("button", { name: "Rose" }));
    await user.click(within(modal).getByRole("switch"));
    const scope = modal.closest(".gk-theme-rose");
    expect(scope).toHaveAttribute("data-density", "compact");
    expect(scope).toContainElement(screen.getByRole("main"));
    await user.click(within(modal).getByRole("button", { name: "Reset" }));
    expect(scope).toHaveClass("gk-theme-genesis");
    expect(scope).toHaveAttribute("data-density", "comfortable");
  });
});
