import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "styled-components";
import theme from "../../../src/theme";
import type { Character } from "../../../src/apollo/queries";
import History from "../../../src/views/history/index";

const history: Character[] = [
  {
    id: "1",
    name: "Rick Sanchez",
    status: "Alive",
    species: "Human",
    type: "",
    gender: "Male",
    origin: null,
    location: null,
    image: "https://example.com/rick.png",
    episode: [{ name: "Pilot" }],
    created: "2020-01-01T00:00:00.000Z"
  },
  {
    id: "2",
    name: "Morty Smith",
    status: "Alive",
    species: "Human",
    type: "",
    gender: "Male",
    origin: null,
    location: null,
    image: "https://example.com/morty.png",
    episode: [{ name: "Pilot" }],
    created: "2020-01-01T00:00:00.000Z"
  }
];

describe("History", () => {
  it("renders every character in the history and selects by index", async () => {
    const user = userEvent.setup();
    const selectCharacter = vi.fn();

    render(
      <ThemeProvider theme={theme}>
        <History history={history} selectCharacter={selectCharacter} />
      </ThemeProvider>
    );

    expect(screen.getByText("Rick Sanchez")).toBeInTheDocument();
    expect(screen.getByText("Morty Smith")).toBeInTheDocument();

    const viewButtons = screen.getAllByRole("button", { name: /view/i });
    expect(viewButtons).toHaveLength(2);

    await user.click(viewButtons[1]);
    expect(selectCharacter).toHaveBeenCalledWith(1);
  });
});
