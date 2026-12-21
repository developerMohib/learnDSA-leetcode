"use strict";
{
    /*
      Problem is : From an array, i have to find out the sum of distance
      Here give an array and i have to look for
      element distance in an array
      then make sum by these elements distance
  */
    const list1 = [1, 3, 1, 1, 2];
    function distance(nums) {
        const length = nums.length;
        const arr = new Array(length).fill(0);
        const indexMap = new Map();
        for (let i = 0; i < length; i++) {
            if (!indexMap.has(nums[i]))
                indexMap.set(nums[i], []);
            indexMap.get(nums[i]).push(i);
        }
        for (const group of indexMap.values()) {
            const len = group.length;
            let runningSum = 0;
            for (let i = 0; i < len; i++) {
                arr[group[i]] += group[i] * i - runningSum;
                runningSum += group[i];
            }
            runningSum = 0;
            for (let i = len - 1; i >= 0; i--) {
                const rightCount = len - 1 - i;
                arr[group[i]] += runningSum - group[i] * rightCount;
                runningSum = group[i];
            }
        }
        return arr;
    }
    console.log(distance(list1));
    // end
}
