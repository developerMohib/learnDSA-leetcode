"use strict";
// Problem is make a string from two string : like :- "mohib", "abc" => "maobhcib"
// way 1
function makeString(str1, str2) {
    // max len coz loop colbo borota onu jayi
    const maxLen = str1.length > str2.length ? str1.length : str2.length;
    let result = "";
    for (let i = 0; i < maxLen; i++) {
        if (i < str1.length) {
            result = result + str1[i];
        }
        if (i < str2.length) {
            result = result + str2[i];
        }
    }
    return result;
}
// console.log(makeString("mohib", "abc"));
// way two while loop
function makeStringWhile(str1, str2) {
    let i = 0;
    let result = "";
    while (i < str1.length || i < str2.length) {
        if (i < str1.length) {
            result = result + str1[i];
        }
        if (i < str2.length) {
            result = result + str2[i];
        }
        i++;
    }
    return result;
}
console.log(makeStringWhile("mohib", "abe"));
