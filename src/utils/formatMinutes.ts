/** Writes a number of minutes for people, for example 95 as "1 hr 35 min". */
export function formatMinutes(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  if (hours === 0) {
    return `${minutes} min`
  }
  return minutes === 0 ? `${hours} hr` : `${hours} hr ${minutes} min`
}
