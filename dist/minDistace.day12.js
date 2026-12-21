"use strict";
{
    // Problem is :
    // Get minimum number between my given number and from array
    const arr = [1, 2, 3, 4, 5, 3];
    const target = 3;
    const start = 5;
    function mindistace(nums, target, start) {
        let min = Infinity;
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] === target) {
                min = Math.min(min, Math.abs(nums[i]));
            }
        }
        return min;
    }
    console.log(mindistace(arr, target, start));
}
