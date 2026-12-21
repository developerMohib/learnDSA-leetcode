function partitionArray(nums: number[], k: number): number {
  nums.sort((a, b) => a - b);
  // let's count group and make diff
  let group: number = 1; // minimum 1 group
  let newStart: number = 0; // for comparision

  for (let i = 1; i <= nums.length; i++) {
    if (nums[i] - nums[newStart] > k) {
      group++;
      newStart = i;
    }
  }

  return group;
}
console.log(partitionArray([4, 2, 1, 3, 5, 6], 6));
