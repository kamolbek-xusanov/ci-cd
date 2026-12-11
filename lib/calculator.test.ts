import test from "node:test"
import { describe, it, expect } from "vitest"

export function sum(a: number, b: number) {
    return a + b
}

export function subtract(a: number, b: number) {
    return a - b
}

describe("Matematik funksiyalar", () => {
    it("ikki sonni qo'shish", () => {
        expect(sum(2, 3)).toBe(5)
    })

    test("Ikki sonni ayirish", () => {
        expect(subtract(5,3)).toBe(4)
    })
})

