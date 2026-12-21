"use strict";
const arr = [10, 15, 35, 60, 30];
// Problem : make the summation 125 (highest) by three numbers from this array
// first and easy way
function getMaxFromArr(arr) {
    // make it sort bcoz large number come first
    const sortedArr = arr.sort((a, b) => b - a);
    const sum = sortedArr[0] + sortedArr[1] + sortedArr[2];
    return sum;
}
// console.log(getMaxFromArr(arr));
// second and logic building way
function maxSum(arr) {
    let firstBig = -Infinity;
    let secondBig = -Infinity;
    let thirdBig = -Infinity;
    for (let i = 0; i < arr.length; i++) {
        if (firstBig < arr[i]) {
            thirdBig = secondBig;
            secondBig = firstBig;
            firstBig = arr[i];
        }
        else if (secondBig < arr[i]) {
            thirdBig = secondBig;
            secondBig = arr[i];
        }
        else if (thirdBig < arr[i]) {
            thirdBig = arr[i];
        }
    }
    const sum = firstBig + secondBig + thirdBig;
    return sum;
}
console.log(maxSum(arr));
