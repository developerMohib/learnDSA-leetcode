"use strict";
{
    // Problem is : Two Sum ( collected from Leetcode )
    // Topic : add two element from in an array, which sum is equal to target
    const arr = [1, 8, 10, 14];
    const target = 9;
    function twoSum(arr, target) {
        let result = [];
        for (let i = 0; i < arr.length; i++) {
            for (let j = i + 1; j < arr.length; j++) {
                if ((arr[i] + arr[j]) === target) {
                    result.push(i, j);
                }
            }
        }
        return result;
    }
    console.log(twoSum(arr, target));
}
