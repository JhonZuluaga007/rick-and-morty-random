import { render } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import theme from "../../../../src/theme";
import Loader from "../../../../src/components/common/loader/index";

describe("Loader", () => {
  it("renders its four spinner segments and applies a custom class", () => {
    const { container } = render(
      <ThemeProvider theme={theme}>
        <Loader size="20" className="custom-loader" />
      </ThemeProvider>
    );

    const loaderContainer = container.firstElementChild;
    expect(loaderContainer).toHaveClass("custom-loader");
    expect(loaderContainer?.children).toHaveLength(4);
  });

  it("accepts alignSelf and marginT props without breaking the layout", () => {
    const { container } = render(
      <ThemeProvider theme={theme}>
        <Loader alignSelf="center" marginT={10} />
      </ThemeProvider>
    );

    expect(container.firstElementChild?.children).toHaveLength(4);
  });
});
