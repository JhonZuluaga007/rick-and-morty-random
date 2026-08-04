import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "styled-components";
import { MockedProvider } from "@apollo/client/testing";
import { GET_CHARACTER, type Character } from "../../src/apollo/queries";
import theme from "../../src/theme";
import App from "../../src/App/index";

const characterA: Character = {
  id: "413",
  name: "Rick Sanchez",
  status: "Alive",
  species: "Human",
  type: "",
  gender: "Male",
  origin: { name: "Earth" },
  location: { name: "Earth" },
  image: "https://example.com/rick.png",
  episode: [{ name: "Pilot" }],
  created: "2020-01-01T00:00:00.000Z"
};

const characterB: Character = {
  id: "83",
  name: "Morty Smith",
  status: "Alive",
  species: "Human",
  type: "",
  gender: "Male",
  origin: { name: "Earth" },
  location: { name: "Earth" },
  image: "https://example.com/morty.png",
  episode: [{ name: "Pilot" }],
  created: "2020-01-01T00:00:00.000Z"
};

const mocks = [
  {
    request: { query: GET_CHARACTER, variables: { id: 413 } },
    result: { data: { character: characterA } }
  },
  {
    request: { query: GET_CHARACTER, variables: { id: 83 } },
    result: { data: { character: characterB } }
  }
];

const renderApp = () =>
  render(
    <ThemeProvider theme={theme}>
      <MockedProvider mocks={mocks} addTypename={false}>
        <App />
      </MockedProvider>
    </ThemeProvider>
  );

describe("App", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("generates a character, adds it to history, and selects a past one", async () => {
    const user = userEvent.setup();
    vi.spyOn(Math, "random").mockReturnValue(0.5);
    renderApp();

    await user.click(screen.getByRole("button", { name: /generate/i }));
    expect(
      await screen.findByRole("heading", { name: "Rick Sanchez" })
    ).toBeInTheDocument();

    vi.spyOn(Math, "random").mockReturnValue(0.1);
    await user.click(screen.getByRole("button", { name: /generate/i }));
    expect(
      await screen.findByRole("heading", { name: "Morty Smith" })
    ).toBeInTheDocument();

    const historyEntry = screen.getByText("Rick Sanchez").closest("div");
    expect(historyEntry).not.toBeNull();
    const viewButton = within(historyEntry as HTMLElement).getByRole("button", {
      name: /view/i
    });
    await user.click(viewButton);

    expect(
      screen.getByRole("heading", { name: "Rick Sanchez" })
    ).toBeInTheDocument();
  });
});
