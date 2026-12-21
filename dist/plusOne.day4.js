"use strict";
{
    const arr = [2, 4, 1, 5, 3, 9];
    // Problem is Plus one in last element
    function plusOne(arr) {
        for (let i = arr.length - 1; i >= 0; i--) {
            if (arr[i] < 9) {
                arr[i] = arr[i] + 1;
                return arr;
            }
            arr[i] = 0;
        }
        arr.unshift(1);
        return arr;
    }
    console.log(plusOne(arr));
}
