import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import App from "./App.jsx";
import emojiList from "./emojiList.js";

afterEach(cleanup);

describe("Emoji Search", () => {
  it("başlığı render eder", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "Emoji Search" })).toBeInTheDocument();
  });

  it("açılışta emoji listesinin tamamını render eder", () => {
    render(<App />);
    expect(screen.getAllByRole("listitem")).toHaveLength(emojiList.length);
    expect(screen.getByRole("button", { name: "Grinning" })).toBeInTheDocument();
  });

  it("filtreye göre listeyi yeniden render eder", async () => {
    const user = userEvent.setup();
    render(<App />);
    const input = screen.getByRole("textbox", { name: "search" });

    await user.type(input, "animal");
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.queryByRole("button", { name: "Pizza" })).not.toBeInTheDocument();

    await user.clear(input);
    expect(screen.getAllByRole("listitem")).toHaveLength(emojiList.length);
  });

  it("tıklanan emojiyi panoya kopyalar", async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, "writeText");
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Rocket" }));
    expect(writeText).toHaveBeenCalledWith("🚀");
    expect(await navigator.clipboard.readText()).toBe("🚀");
  });
});
