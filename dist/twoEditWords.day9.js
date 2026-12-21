"use strict";
{
    // start
    // Problem is : two Edit Words from two,
    // duita word er modde 2 ta borno change korle jodi target word pawa jay,
    // tobe eitay ans
    const queries = ["word", "note", "ants", "wood"];
    const dictionary = ["wood", "joke", "moat"];
    function isValid(query, word) {
        if (query.length !== word.length)
            return false;
        let diff = 0;
        for (let i = 0; i < query.length; i++) {
            if (query[i] !== word[i]) {
                diff++;
                if (diff > 2)
                    return false;
            }
        }
        return true;
    }
    function twoEditWords(queries, dictionary) {
        let result = [];
        for (let query of queries) {
            for (let word of dictionary) {
                if (isValid(query, word)) {
                    result.push(query);
                    break;
                }
            }
        }
        return result;
    }
    console.log(twoEditWords(queries, dictionary));
    // end
}
