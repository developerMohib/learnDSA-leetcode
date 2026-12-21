"use strict";
// The problem is :- akta number pabo. seta ke ultabo.. tarpore dui tar biyogfol fer korbo
function mirrorDistance(num) {
    // reverse
    const reverseNum = Number(String(num).split("").reverse().join(""));
    const distance = Math.abs(num - reverseNum);
    return distance;
}
console.log(mirrorDistance(23));
