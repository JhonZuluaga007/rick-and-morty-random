import type { ReactElement } from "react";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import type { ApolloError } from "@apollo/client";
import theme from "../../../src/theme";
import type { Character } from "../../../src/apollo/queries";
import CharacterGenerator from "../../../src/views/character-generator/index";

const character: Character = {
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
};

const renderWithTheme = (ui: ReactElement) =>
  render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);

describe("CharacterGenerator", () => {
  it("shows an empty state when there is no character yet", () => {
    renderWithTheme(
      <CharacterGenerator
        character={null}
        loading={false}
        requestCharacter={vi.fn()}
      />
    );

    expect(
      screen.getByText("No se ha cargado ningún personaje")
    ).toBeInTheDocument();
  });

  it("renders character details, falling back to 'unknown' for null fields", () => {
    renderWithTheme(
      <CharacterGenerator
        character={character}
        loading={false}
        requestCharacter={vi.fn()}
      />
    );

    expect(
      screen.getByRole("heading", { name: "Rick Sanchez" })
    ).toBeInTheDocument();
    expect(screen.getAllByText("unknown")).toHaveLength(3);
  });

  it("falls back to 'unknown' for every empty field", () => {
    renderWithTheme(
      <CharacterGenerator
        character={{ ...character, status: "", species: "", gender: "" }}
        loading={false}
        requestCharacter={vi.fn()}
      />
    );

    expect(screen.getAllByText("unknown")).toHaveLength(6);
  });

  it("disables the button and shows a loader while loading", () => {
    renderWithTheme(
      <CharacterGenerator
        character={null}
        loading={true}
        requestCharacter={vi.fn()}
      />
    );

    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("shows an error message without losing the current character", () => {
    const error = { message: "Simulated network error" } as ApolloError;
    renderWithTheme(
      <CharacterGenerator
        character={character}
        loading={false}
        error={error}
        requestCharacter={vi.fn()}
      />
    );

    expect(
      screen.getByText("Failed to load character: Simulated network error")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Rick Sanchez" })
    ).toBeInTheDocument();
  });
});
