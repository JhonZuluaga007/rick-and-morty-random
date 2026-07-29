import Button from "../../components/common/button";
import { Card, CardBody, CharacterImage, Title } from "./elements";
import type { Character } from "../../apollo/queries";

export interface HistoryProps {
  history: Character[];
  selectCharacter: (id: number) => void;
}

const History = ({ history, selectCharacter }: HistoryProps) => (
  <>
    <Title>History</Title>
    {history.map((character, index) => (
      <Card key={character.id ?? index} marginB="20">
        <CharacterImage src={character.image} />
        <CardBody>
          {character.name}
          <Button
            onClick={() => selectCharacter(index)}
            variant="outlined"
            color="secondary"
          >
            View
          </Button>
        </CardBody>
      </Card>
    ))}
  </>
);

export default History;
