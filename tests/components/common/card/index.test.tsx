import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import theme from "../../../../src/theme";
import {
  Card,
  CardBody,
  CardHeader
} from "../../../../src/components/common/card/index";

describe("CardHeader", () => {
  it("renders the title and subtitle when provided", () => {
    render(
      <ThemeProvider theme={theme}>
        <CardHeader title="Rick Sanchez" subtitle="Character id: 1" />
      </ThemeProvider>
    );

    expect(
      screen.getByRole("heading", { name: "Rick Sanchez" })
    ).toBeInTheDocument();
    expect(screen.getByText("Character id: 1")).toBeInTheDocument();
  });

  it("renders nothing when neither title nor subtitle is provided", () => {
    const { container } = render(
      <ThemeProvider theme={theme}>
        <CardHeader />
      </ThemeProvider>
    );

    expect(container.querySelector("h5, h6")).toBeNull();
  });
});

describe("Card", () => {
  it("renders its children inside a Card/CardBody composition", () => {
    render(
      <ThemeProvider theme={theme}>
        <Card>
          <CardBody>Content</CardBody>
        </Card>
      </ThemeProvider>
    );

    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("accepts margin props without breaking the layout", () => {
    render(
      <ThemeProvider theme={theme}>
        <Card marginT={10} marginL={10} marginR={10}>
          <CardBody>Content</CardBody>
        </Card>
      </ThemeProvider>
    );

    expect(screen.getByText("Content")).toBeInTheDocument();
  });
});
