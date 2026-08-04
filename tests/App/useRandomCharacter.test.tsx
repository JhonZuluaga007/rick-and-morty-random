import type { ReactNode } from "react";
import { renderHook, waitFor, act } from "@testing-library/react";
import { MockedProvider, type MockedResponse } from "@apollo/client/testing";
import { GET_CHARACTER, type Character } from "../../src/apollo/queries";
import { useRandomCharacter } from "../../src/App/useRandomCharacter";

const character: Character = {
  id: "413",
  name: "Test Character",
  status: "Alive",
  species: "Human",
  type: "",
  gender: "Male",
  origin: { name: "Earth" },
  location: { name: "Earth" },
  image: "https://example.com/image.png",
  episode: [{ name: "Pilot" }],
  created: "2020-01-01T00:00:00.000Z"
};

const successMock = {
  request: { query: GET_CHARACTER, variables: { id: 413 } },
  result: { data: { character } }
};

const errorMock = {
  request: { query: GET_CHARACTER, variables: { id: 413 } },
  error: new Error("Network error")
};

const wrapper = (mocks: MockedResponse[]) => {
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <MockedProvider mocks={mocks} addTypename={false}>
      {children}
    </MockedProvider>
  );
  return Wrapper;
};

describe("useRandomCharacter", () => {
  beforeEach(() => {
    vi.spyOn(Math, "random").mockReturnValue(0.5);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("fetches a character and adds it to the history", async () => {
    const { result } = renderHook(() => useRandomCharacter(), {
      wrapper: wrapper([successMock])
    });

    act(() => {
      result.current.requestCharacter();
    });

    await waitFor(() => expect(result.current.character).toEqual(character));
    expect(result.current.history).toEqual([character]);
    expect(result.current.error).toBeUndefined();
  });

  it("surfaces an error without clearing existing state", async () => {
    const { result } = renderHook(() => useRandomCharacter(), {
      wrapper: wrapper([successMock, errorMock])
    });

    act(() => {
      result.current.requestCharacter();
    });
    await waitFor(() => expect(result.current.character).toEqual(character));

    act(() => {
      result.current.requestCharacter();
    });
    await waitFor(() => expect(result.current.error).toBeDefined());

    expect(result.current.character).toEqual(character);
    expect(result.current.history).toEqual([character]);
  });

  it("selects a character from the history", async () => {
    const { result } = renderHook(() => useRandomCharacter(), {
      wrapper: wrapper([successMock])
    });

    act(() => {
      result.current.requestCharacter();
    });
    await waitFor(() => expect(result.current.history).toHaveLength(1));

    act(() => {
      result.current.selectCharacter(0);
    });

    expect(result.current.character).toEqual(character);
  });
});
