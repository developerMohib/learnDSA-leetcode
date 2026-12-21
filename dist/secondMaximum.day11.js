"use strict";
{
    // Problem is : second highest number in array
    const arr = [1, 2, 3, 4, 5];
    function secondHigh(arr) {
        let highest = arr[0];
        let secHighest = arr[1];
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] > highest && arr[i] !== highest) {
                secHighest = highest;
                highest = arr[i];
            }
        }
        return secHighest;
    }
    console.log(secondHigh(arr));
}
