describe("apollo client", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("throws a clear error when VITE_API_URL is missing", async () => {
    vi.stubEnv("VITE_API_URL", "");

    await expect(import("../../src/apollo/client")).rejects.toThrow(
      "Missing VITE_API_URL environment variable"
    );
  });

  it("creates an ApolloClient when VITE_API_URL is set", async () => {
    vi.stubEnv("VITE_API_URL", "https://example.com/graphql");

    const { default: client } = await import("../../src/apollo/client");

    expect(client).toBeDefined();
  });
});
