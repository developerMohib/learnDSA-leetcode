"use strict";
{
    // The problem is : Binary Search To an rotate array
    const nums = [1, 2, 4, 4, 5, 6, 7];
    function findMin(nums) {
        let left = 0;
        let right = nums.length - 1;
        while (left < right) {
            let mid = Math.floor((left + right) / 2);
            if (nums[mid] < nums[right]) {
                right = mid;
            }
            else if (nums[mid] > nums[right]) {
                left = mid + 1;
            }
            else {
                right--;
            }
        }
        return nums[left];
    }
    console.log(findMin(nums));
}
