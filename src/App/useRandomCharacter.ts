import { useCallback, useState } from "react";
import { useLazyQuery, type ApolloError } from "@apollo/client";
import { GET_CHARACTER, type Character } from "../apollo/queries";

const MAX_CHARACTER_ID = 826;

export interface UseRandomCharacterResult {
  character: Character | null;
  history: Character[];
  loading: boolean;
  error: ApolloError | undefined;
  requestCharacter: () => void;
  selectCharacter: (index: number) => void;
}

export const useRandomCharacter = (): UseRandomCharacterResult => {
  const [character, setCharacter] = useState<Character | null>(null);
  const [history, setHistory] = useState<Character[]>([]);

  const [fetchCharacter, { loading, error }] = useLazyQuery(GET_CHARACTER, {
    fetchPolicy: "network-only",
    onCompleted: (data) => {
      setCharacter(data.character);
      setHistory((prev) => [data.character, ...prev]);
    }
  });

  const requestCharacter = useCallback(() => {
    const randomId = Math.ceil(Math.random() * MAX_CHARACTER_ID);
    void fetchCharacter({ variables: { id: randomId } });
  }, [fetchCharacter]);

  const selectCharacter = useCallback(
    (index: number) => {
      setCharacter(history[index]);
      window.scrollTo(0, 0);
    },
    [history]
  );

  return {
    character,
    history,
    loading,
    error,
    requestCharacter,
    selectCharacter
  };
};
