import { render } from "@testing-library/react";
import { useClient, type Client } from "urql";
import { expect, it } from "vitest";
import { FairuProvider } from "../../src/client/FairuProvider";

it("reuses equivalent client settings and isolates credential changes", () => {
  let current: Client | undefined;
  function Probe() {
    current = useClient();
    return null;
  }
  const tree = (getToken: () => string, enabled = true) => (
    <FairuProvider getToken={getToken} cache={{ enabled }}>
      <Probe />
    </FairuProvider>
  );
  const first = () => "mock-one";
  const second = () => "mock-two";
  const view = render(tree(first));
  const original = current;
  expect(original).toBeDefined();
  view.rerender(tree(first));
  expect(current).toBe(original);
  view.rerender(tree(second));
  expect(current).not.toBe(original);
  const changed = current;
  view.rerender(tree(second, false));
  expect(current).not.toBe(changed);
  view.unmount();
});
