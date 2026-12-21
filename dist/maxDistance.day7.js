"use strict";
{
    //   console.log("day 7");
    // Problem is: max distance from in array,
    // duita vinno element er, max distance
    const array = [1, 1, 2, 6, 1, 1, 1];
    function maxDistance(colors) {
        const length = colors.length;
        let max = 0;
        for (let i = length - 1; i >= 0; i--) {
            if (colors[0] !== colors[i]) {
                max = Math.max(max, i);
                break;
            }
        }
        for (let i = 0; i < length - 1; i++) {
            if (colors[i] !== colors[length - 1]) {
                max = Math.max(max, length - 1 - i);
                break;
            }
        }
        return max;
    }
    console.log(maxDistance(array));
}
