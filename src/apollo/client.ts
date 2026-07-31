import { ApolloClient, InMemoryCache } from "@apollo/client";

const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
  throw new Error(
    "Missing VITE_API_URL environment variable. Define it in your .env file (see .env.example)."
  );
}

const client = new ApolloClient({
  uri: apiUrl,
  cache: new InMemoryCache()
});

export default client;
