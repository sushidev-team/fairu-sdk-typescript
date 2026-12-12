import { expect, it } from "vitest";
import { ApiOperations, apiDocuments, createApiClient } from "../../src/api";
it("discovers reads offline and includes writes only by request", async () => {
  expect(ApiOperations.discover().every((x) => x.kind === "query")).toBe(true);
  expect(ApiOperations.discover("", true).map((x) => x.field)).toEqual(
    Object.keys(apiDocuments),
  );
  const [update] = ApiOperations.discover("updatefairuvideochannelradio", true);
  expect(update.required).toEqual(["id", "crossfade_seconds"]);
  update.required.length = 0;
  expect(
    ApiOperations.discover("updatefairuvideochannelradio", true)[0].required,
  ).toHaveLength(2);
  await expect(
    createApiClient().execute("constructor" as never, {} as never),
  ).rejects.toThrow("Unknown Fairu operation");
});
