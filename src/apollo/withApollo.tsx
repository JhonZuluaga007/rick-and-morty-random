import { ApolloConsumer, type ApolloClient } from "@apollo/client";
import type { ComponentType } from "react";

export interface WithApolloProps {
  client: ApolloClient<object>;
}

const withApollo = <P extends object>(
  Component: ComponentType<P & WithApolloProps>
) => {
  const WithApollo = (props: P) => (
    <ApolloConsumer>
      {(client) => <Component {...props} client={client} />}
    </ApolloConsumer>
  );
  WithApollo.displayName = `withApollo(${Component.displayName || Component.name || "Component"})`;
  return WithApollo;
};

export default withApollo;
