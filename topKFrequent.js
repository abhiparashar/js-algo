function topKFrequent(arr, k) {
  const result = []
  let map = new Map()
  if (arr.length === k) return arr
  for (let index = 0; index < arr.length; index++) {
    map.set(
      arr[index],
      (map.get(arr[index]) || 0) + 1
    );
  }
  const buckets = Array.from({ length: arr.length + 1 }, () => [])

  for (const [num, count] of map) {
    buckets[count].push(num)
  }

  for (let index = buckets.length - 1; index >= 0 && result.length < k; index--) {
    result.push(...buckets[index])
  }

  return result.slice(0, k);
}
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2));    // [1, 2]
console.log(topKFrequent([1], 1));               // [1]
console.log(topKFrequent([1, 2], 2));             // [1, 2] ← k = array length
console.log(topKFrequent([4, 4, 4, 6, 6, 6, 7], 1));  // [4] or [6] ← tie, both valid
console.log(topKFrequent([1, 1, 2, 2, 3], 2));       // [1, 2]