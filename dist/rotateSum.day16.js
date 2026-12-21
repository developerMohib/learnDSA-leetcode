"use strict";
{
    // Problem is: Rotate element in an array and find out
    // maximum sum by multiple index and element
    const array = [4, 3, 5, 6];
    function rotateElementSum(nums) {
        const length = nums.length;
        if (length <= 1)
            return 0;
        let total = 0;
        let rotateTotal = 0;
        for (let i = 0; i < length; i++) {
            total = total + nums[i];
            rotateTotal = rotateTotal + i * nums[i];
        }
        let highest = rotateTotal;
        for (let k = 1; k < length; k++) {
            rotateTotal = rotateTotal + total - length * nums[length - k];
            highest = Math.max(highest, rotateTotal);
        }
        return highest;
    }
    console.log(rotateElementSum(array));
}
