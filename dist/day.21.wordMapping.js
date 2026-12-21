"use strict";
{
    // Problem : Word Mapping
    /**
      Explain : given a list of words and a weight
      For every word, calculate the total weight of its characters.
      Take that total modulo 26, then convert the result to a letter using reverse alphabet mapping
  
      Example:
      Input:
      words = ["abcd","def","xyz"],
      weights = [5,3,12,14,1,2,3,2,10,6,6,9,7,8,7,10,8,9,6,9,9,8,3,7,7,2]
      abcd = 5+3+12+14 = 34, mod = 34 % 26 = 8 = r (reverse z to a)
      def = 14+1+2 = 17, mod 17 % 26 = 17 = i
      xyz = 7+7+2 = 16, mod 16 % 26 = 16 = j
      Output: "rij"
  */
    const words = ["abcd", "def", "xyz"];
    const weights = [
        5, 3, 12, 14, 1, 2, 3, 2, 10, 6, 6, 9, 7, 8, 7, 10, 8, 9, 6, 9, 9, 8, 3, 7,
        7, 2,
    ];
    function wordMapping(words, weights) {
        let strResult = "";
        for (const word of words) {
            let totalSumOfCh = 0;
            for (const ch of word) {
                const indexOfCh = ch.charCodeAt(0) - "a".charCodeAt(0);
                totalSumOfCh = totalSumOfCh + weights[indexOfCh];
            }
            const mod = totalSumOfCh % 26;
            strResult = strResult + String.fromCharCode("z".charCodeAt(0) - mod);
        }
        return strResult;
    }
    console.log(wordMapping(words, weights));
}
