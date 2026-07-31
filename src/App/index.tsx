import Layout from "../components/layout/components";
import CharacterGenerator from "../views/character-generator";
import History from "../views/history";
import { useRandomCharacter } from "./useRandomCharacter";

const App = () => {
  const {
    character,
    history,
    loading,
    error,
    requestCharacter,
    selectCharacter
  } = useRandomCharacter();

  return (
    <Layout>
      <CharacterGenerator
        loading={loading}
        error={error}
        character={character}
        requestCharacter={requestCharacter}
      />
      {history.length > 0 && (
        <History selectCharacter={selectCharacter} history={history} />
      )}
    </Layout>
  );
};

export default App;
