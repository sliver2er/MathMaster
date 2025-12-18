import { describe, it, expect } from 'vitest'
import { add, subtract, multiply, divide } from './math'

describe('math utils', () => {
  describe('add', () => {
    it('두 숫자를 더한다', () => {
      expect(add(1, 2)).toBe(3)
      expect(add(-1, 1)).toBe(0)
      expect(add(0, 0)).toBe(0)
    })
  })

  describe('subtract', () => {
    it('두 숫자를 뺀다', () => {
      expect(subtract(5, 3)).toBe(2)
      expect(subtract(1, 1)).toBe(0)
      expect(subtract(0, 5)).toBe(-5)
    })
  })

  describe('multiply', () => {
    it('두 숫자를 곱한다', () => {
      expect(multiply(2, 3)).toBe(6)
      expect(multiply(-2, 3)).toBe(-6)
      expect(multiply(0, 5)).toBe(0)
    })
  })

  describe('divide', () => {
    it('두 숫자를 나눈다', () => {
      expect(divide(6, 2)).toBe(3)
      expect(divide(5, 2)).toBe(2.5)
      expect(divide(-6, 2)).toBe(-3)
    })

    it('0으로 나누면 에러를 던진다', () => {
      expect(() => divide(5, 0)).toThrow('0으로 나눌 수 없습니다')
    })
  })
})
