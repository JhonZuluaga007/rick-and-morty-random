import React from "react";
import { ApolloConsumer } from "@apollo/client";

const withApollo = Component => props => (
  <ApolloConsumer>
    {client => <Component {...props} client={client} />}
  </ApolloConsumer>
);

export default withApollo;
