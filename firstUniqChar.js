function firstUniqChar(string) {
  let map = new Map()
  for (const element of string) {
    map.set(element, (map.get(element) || 0) + 1)
  }
  for (let index = 0; index < string.length; index++) {
    if (map.get(string[index]) === 1) {
      return index
    }
  }
  return -1;
}

console.log(firstUniqChar("leetcode"));// 0  → 'l'
console.log(firstUniqChar("loveleetcode")); // 2  → 'v'
console.log(firstUniqChar("aabb"));         // -1 → no unique char
console.log(firstUniqChar("z"));            // 0  ← single char always unique
console.log(firstUniqChar("aab"));          // 2  → 'b'
console.log(firstUniqChar("aada"));         // 3  → 'a'... wait, let's check: a=3,d=1 → 'd' at index 
// Correction: firstUniqChar("aada") → 2 ('d')