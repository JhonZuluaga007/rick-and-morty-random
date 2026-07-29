import { ApolloConsumer } from "@apollo/client";

const withApollo = (Component) => {
  const WithApollo = (props) => (
    <ApolloConsumer>
      {(client) => <Component {...props} client={client} />}
    </ApolloConsumer>
  );
  WithApollo.displayName = `withApollo(${Component.displayName || Component.name || "Component"})`;
  return WithApollo;
};

export default withApollo;
