import { describe, expect, it } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/assets/error-messages";

describe("Hello to Bob", () => {
  it("returns 'Hello , Bob!' when sayHello is called with 'Bob'", () => {
    const result = sayHello("Bob");
    expect(result).toBe("Hello BOB");
  });
  it.each([
    [12, "a number"],
    [null, "this is a null"],
    [undefined, "undefined value"],
  ])("throws an error for each pass: %s, %s", (input, _description) => {
    expect(() => sayHello(input)).toThrow(ERROR_MESSAGES.stringError);
  });

  it("throws when passed a boolean", () => {
    expect(() => sayHello(true)).toThrow(ERROR_MESSAGES.stringError);
  });

  it("throws when passed an object", () => {
    expect(() => sayHello({ name: "Bob" })).toThrow(ERROR_MESSAGES.stringError);
  });
});
