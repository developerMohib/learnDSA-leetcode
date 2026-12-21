"use strict";
{
    // Problem is: Find minimum element in a rotated sorted array
    const arr = [4, 5, 6, 7, 1, 2, 3];
    function findMinEl(arr) {
        for (let i = 0; i < arr.length - 1; i++) {
            if (arr[i] > arr[i + 1]) {
                return arr[i + 1];
            }
        }
        return 0;
    }
    console.log(findMinEl(arr));
}
