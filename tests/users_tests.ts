import {describe, it} from "vitest";
import {createUser} from "../src/users";

describe("user related fns", () => {
    it("should create a user", () => {
        const user = createUser();
        expect(user).toBeDefined();
    });