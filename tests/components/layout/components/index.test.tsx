import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import theme from "../../../../src/theme";
import Layout from "../../../../src/components/layout/components/index";

describe("Layout", () => {
  it("renders the navbar and its children inside main", () => {
    render(
      <ThemeProvider theme={theme}>
        <Layout>
          <p>Page content</p>
        </Layout>
      </ThemeProvider>
    );

    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByRole("main")).toContainElement(
      screen.getByText("Page content")
    );
  });
});
