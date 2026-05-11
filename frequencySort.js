function frequencySort(string) {
  let map = new Map()
  for (const element of string) {
    map.set(element, (map.get(element) || 0) + 1)
  }
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([char, count]) => char.repeat(count))
    .join('')
}

console.log(frequencySort("tree"));    // "eert" or "eetr"
console.log(frequencySort("cccaaa")); // "cccaaa" or "aaaccc"
console.log(frequencySort("Aabb"));   // "bbAa" — 'A' !== 'a', treated separately
console.log(frequencySort("a"));      // "a"
console.log(frequencySort("aaabbb")); // "aaabbb" or "bbbaaa"