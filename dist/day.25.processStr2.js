"use strict";
{
    // Problem : Process string with special ii
    // Find out only targeted char from string
    // Process to solve :
    // To make the string as array
    // length increase with char adding when condition true
    // length reduce with char when finding char
    // if * than remove last char
    // if # than duplicate last char
    // if % than reverse string
    const str = "a#b%*";
    function processStr(s, k) {
        let operations = [];
        let currentLen = 0;
        // to make array with count length
        for (const char of s) {
            if (char === "*") {
                if (currentLen > 0) {
                    currentLen--;
                    operations.push(char);
                }
            }
            else if (char === "#") {
                currentLen = 2 * currentLen;
                operations.push(char);
            }
            else if (char === "%") {
                operations.push(char);
            }
            else {
                currentLen++;
                operations.push(char);
            }
        }
        // immidiately return if k>currentlen
        if (k >= currentLen)
            return ".";
        let targetIndex = k;
        for (let i = operations.length - 1; i >= 0; i--) {
            // let the targeted char is operation
            const operation = operations[i];
            if (operation === "*") {
                // reducue length, it's mean remove last one
                currentLen++;
            }
            else if (operation === "#") {
                // when we increase for geting "#" now we just cut these thing
                const halfLen = currentLen / 2;
                currentLen = halfLen;
                targetIndex = targetIndex % halfLen;
            }
            else if (operation === "%") {
                // find the targeted char
                targetIndex = currentLen - 1 - targetIndex;
            }
            else {
                // else len will be decress
                currentLen--;
                if (targetIndex === currentLen) {
                    return operation;
                }
            }
        }
        return ".";
    }
    console.log(processStr(str, 1));
}
