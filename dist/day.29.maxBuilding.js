"use strict";
{
    /** Problem : -- Maximum Building Height --
  
  => তুমি n টা building বানাবে, লাইনে সাজানো (1 থেকে n)। কিছু নিয়ম মানতে হবে:
  => প্রথম building এর height অবশ্যই 0 হতে  (id=1)
  => পাশাপাশি দুইটা building এর height-এর পার্থক্য সর্বোচ্চ 1 হতে পারবে (অর্থাৎ diff ±1 )এর বেশি না)।
  => কিছু building-এ একটা maximum height limit দেওয়া আছে (restrictions array তে) — যেমন [2,1] মানে building 2 এর height সর্বোচ্চ 1 হতে পারবে।
  
  বের করতে হবে — সবচেয়ে লম্বা building কত উঁচু হতে পারে, এই সব নিয়ম মেনে
  */
    const n1 = 5;
    const restrictions1 = [
        [2, 1],
        [4, 1],
    ]; // Output: 2
    const n2 = 10;
    const restrictions2 = [
        [5, 3],
        [2, 5],
        [7, 4],
        [10, 3],
    ]; // Output: 5
    const n3 = 6;
    const restrictions3 = []; // Output: 5
    function maxBuilding(n, restrictions) {
        restrictions.sort((a, b) => a[0] - b[0]);
        const len = restrictions.length;
        if (restrictions[len - 1][0] !== n) {
            restrictions.push([n, n - 1]);
        }
        // left to right
        for (let i = 1; i < len; i++) {
            const [id1, h1] = restrictions[i - 1];
            const [id2, h2] = restrictions[i];
            restrictions[i][1] = Math.min(h2, h1 + (id2 - id1));
        }
        // right to left
        for (let i = len - 2; i >= 0; i--) {
            const [id1, h1] = restrictions[i];
            const [id2, h2] = restrictions[i + 1];
            restrictions[i][1] = Math.min(h1, h2 + (id2 - id1));
        }
        // peak
        let maxHight = 0;
        for (let i = 1; i < len; i++) {
            const [id1, h1] = restrictions[i - 1];
            const [id2, h2] = restrictions[i];
            const d = id2 - id1;
            const peak = Math.floor((h1 + h2 + d) / 2);
            maxHight = Math.max(maxHight, peak);
        }
        return maxHight;
    }
    console.log(maxBuilding(n2, restrictions2));
}
