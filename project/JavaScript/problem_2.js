/**
 * Two Sum – returns indices of the two numbers that add up to target.
 * Assumes exactly one solution and no reuse of the same element.
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]} array of two indices
 */
function findTwoSum(nums, target) {
  // Outer loop: for each element
  for (let i = 0; i < nums.length; i++) {
    // Inner loop: check the rest of the array
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j]; // found the pair
      }
    }
  }
  // According to problem, solution always exists, but we include a fallback.
  return [];
}

// ---------- Test Cases ----------
console.log('Test 1: nums=[2,7,11,15], target=9 →',
  findTwoSum([2, 7, 11, 15], 9));   // [0, 1]

console.log('Test 2: nums=[3,2,4], target=6 →',
  findTwoSum([3, 2, 4], 6));        // [1, 2]

console.log('Test 3: nums=[-1,0], target=-1 →',
  findTwoSum([-1, 0], -1));         // [0, 1]