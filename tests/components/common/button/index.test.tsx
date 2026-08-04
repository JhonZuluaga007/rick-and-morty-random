import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "styled-components";
import theme from "../../../../src/theme";
import Button from "../../../../src/components/common/button/index";

describe("Button", () => {
  it("renders its children and handles clicks", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <ThemeProvider theme={theme}>
        <Button onClick={onClick}>Generate</Button>
      </ThemeProvider>
    );

    const button = screen.getByRole("button", { name: "Generate" });
    await user.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("respects the disabled prop", () => {
    render(
      <ThemeProvider theme={theme}>
        <Button disabled>Generate</Button>
      </ThemeProvider>
    );

    expect(screen.getByRole("button", { name: "Generate" })).toBeDisabled();
  });

  it.each(["soft", "link"] as const)(
    "renders the '%s' variant as a clickable button",
    async (variant) => {
      const user = userEvent.setup();
      const onClick = vi.fn();

      render(
        <ThemeProvider theme={theme}>
          <Button variant={variant} onClick={onClick}>
            Generate
          </Button>
        </ThemeProvider>
      );

      await user.click(screen.getByRole("button", { name: "Generate" }));
      expect(onClick).toHaveBeenCalledTimes(1);
    }
  );

  it("renders the 'small' size as a clickable button", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <ThemeProvider theme={theme}>
        <Button size="small" onClick={onClick}>
          Generate
        </Button>
      </ThemeProvider>
    );

    await user.click(screen.getByRole("button", { name: "Generate" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
