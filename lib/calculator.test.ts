import test from "node:test"
import { describe, it, expect } from "vitest"
import { subtract, sum } from "./calculator"

describe("Matematik funksiyalar", () => {
    test("ikki sonni qo'shish", () => {
        expect(sum(2, 3)).toBe(5)
    })

    it("Ikki sonni ayirish", () => {
        expect(subtract(5, 3)).toBe(4)
    })
})

