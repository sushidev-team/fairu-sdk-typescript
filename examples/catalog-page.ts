import { ApiOperations, createApiClient } from "@fairu/sdk/api";

export async function listFiles(token: string) {
  const reads = ApiOperations.discover("FilesCursor");
  const client = createApiClient({
    url: "https://api.fairu.app/graphql",
    token,
  });
  const { fairuFilesCursor: page } = await client.execute("fairuFilesCursor", {
    first: 25,
  });
  return {
    reads,
    files: page?.data ?? [],
    next: page?.pageInfo.hasNextPage ? page.pageInfo.endCursor : null,
  };
}
