"use strict";
{
    // roman to integer
    function romanToInt(str) {
        const romanSign = {
            I: 1,
            V: 5,
            X: 10,
            L: 50,
            C: 100,
            D: 500,
            M: 1000,
        };
        let result = 0;
        for (let i = 0; i < str.length; i++) {
            let curr = romanSign[str[i]];
            let next = romanSign[str[i + 1]];
            if (next && curr < next) {
                result = result - curr;
            }
            else {
                result = result + curr;
            }
        }
        return result;
    }
    console.log(romanToInt("IV"));
}
