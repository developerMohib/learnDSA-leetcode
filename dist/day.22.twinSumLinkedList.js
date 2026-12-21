"use strict";
{
    // Problem : From even length array find max sum
    // Max sum will be first node + last node, and second node + last second node => like this
    const arr = [4, 2, 9, 2, 3];
    function maxPairSum(arr) {
        if (arr.length === 0)
            return 0;
        let left = 0;
        let right = arr.length - 1;
        let maxSum = 0;
        while (left < right) {
            maxSum = Math.max(maxSum, arr[left] + arr[right]);
            left++;
            right--;
        }
        return maxSum;
    }
    console.log(maxPairSum(arr));
}
