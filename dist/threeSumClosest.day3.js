"use strict";
// Problem taken from Leetcode : three sum closest
const array = [1, -1, 2, -2, -4, 3, 4];
const target = 2;
function threeSumClosest(arr, target) {
    const sortedarr = [...arr].sort((a, b) => a - b);
    let closest = sortedarr[0] + sortedarr[1] + sortedarr[2];
    for (let i = 0; i < sortedarr.length - 2; i++) {
        let left = i + 1;
        let right = sortedarr.length - 1;
        while (left < right) {
            const sum = sortedarr[i] + sortedarr[left] + sortedarr[right];
            if (Math.abs(target - sum) < Math.abs(target - closest)) {
                closest = sum;
            }
            if (sum < target) {
                left++;
            }
            else {
                right--;
            }
        }
    }
    return closest;
}
console.log(threeSumClosest(array, target));
