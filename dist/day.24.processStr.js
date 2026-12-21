"use strict";
{
    // Problem : Process String with Special Opentations I
    // Topic : Given a string, i need to change it according to some conditions
    // Condition :
    // if only egnlish letter then no chagne
    // if "#" then duplicate last char which belong on string
    // if "*" then remove last one char
    // if "%" the reverse the string
    const str = "a#b%";
    function processStr(s) {
        let result = "";
        for (const ch of s) {
            if (ch === "#") {
                result = result + result;
            }
            else if (ch === "*") {
                result = result.slice(0, -1);
            }
            else if (ch === "%") {
                result = result.split("").reverse().join("");
            }
            else {
                result = result + ch;
            }
        }
        return result;
    }
    console.log(processStr(str));
}
