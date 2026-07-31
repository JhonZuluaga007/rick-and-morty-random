import { gql, type TypedDocumentNode } from "@apollo/client";

export interface Character {
  id: string;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: { name: string } | null;
  location: { name: string } | null;
  image: string;
  episode: { name: string }[];
  created: string;
}

export interface GetCharacterData {
  character: Character;
}

export interface GetCharacterVars {
  id: number;
}

const GET_CHARACTER: TypedDocumentNode<GetCharacterData, GetCharacterVars> =
  gql`
    query character($id: ID!) {
      character(id: $id) {
        id
        name
        status
        species
        type
        gender
        origin {
          name
        }
        location {
          name
        }
        image
        episode {
          name
        }
        created
      }
    }
  `;

export { GET_CHARACTER };
