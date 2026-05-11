function isAnagram(string1, string2) {
  let map = new Map();
  if (string1.length === 0 && string2.length === 0) {
    return true
  }
  if (string1.length !== string2.length) {
    return false
  }

  for (const element of string1) {
    map.set(element, (map.get(element) || 0) + 1)
  }

  for (const element of string2) {
    if (!map.has(element)) return false;
    map.set(element, map.get(element) - 1)
    if (map.get(element) < 0) return false;
  }

  return true;
}

console.log(isAnagram("anagram", "nagaram")); // true
console.log(isAnagram("rat", "car"));         // false
console.log(isAnagram("", ""));               // true  ← empty strings
console.log(isAnagram("a", "ab"));            // false ← different lengths
console.log(isAnagram("aa", "bb"));           // false ← same length, diff chars
console.log(isAnagram("aacc", "ccac"));       // false