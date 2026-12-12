import { ApiOperations } from "../dist/api.js";
const client = new ApiOperations({
  query(_doc, variables) {
    return { toPromise: async () => ({ data: { fairuFile: variables } }) };
  },
});
let start;
for (let i = -500; i < 100000; i++) {
  if (i === 0) start = performance.now();
  const data = await client.execute("fairuFile", { id: String(i) });
  if (data.fairuFile.id !== String(i)) throw Error("Mock failed");
}
console.log(
  "fairuFile with mocked query method:",
  (performance.now() - start) * 10,
  "ns/request over 100000 samples",
);
