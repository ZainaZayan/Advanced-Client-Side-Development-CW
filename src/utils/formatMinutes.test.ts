import { formatMinutes } from './formatMinutes'

describe('formatMinutes', () => {
  it.each([
    [0, '0 min'],
    [45, '45 min'],
    [60, '1 hr'],
    [95, '1 hr 35 min'],
    [120, '2 hr'],
  ])('writes %i minutes as "%s"', (minutes, expected) => {
    expect(formatMinutes(minutes)).toBe(expected)
  })
})
