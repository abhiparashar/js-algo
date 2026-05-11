function twoSum(arr, target) {
  let map = new Map()
  for (let index = 0; index < array.length; index++) {
    map.set(arr[index], (map.get(arr[index] || 0) + 1))
  }
  for (let index = 0; index < array.length; index++) {
    if (map.has(target - arr[index])) {
      return [map.get(target - arr[index]), i]
    }
    seen.set(nums[i], i);
  }
  return [];
}

console.log(twoSum([2, 7, 11, 15], 9));   // [0, 1]
console.log(twoSum([3, 2, 4], 6));         // [1, 2]
console.log(twoSum([3, 3], 6));            // [0, 1] ← duplicate values!
console.log(twoSum([1, 2, 3, 4], 7));      // [2, 3]
console.log(twoSum([-1, -2, -3, -4], -7)); // [2, 3] ← all negatives
console.log(twoSum([0, 4, 3, 0], 0));      // [0, 3] ← zeros