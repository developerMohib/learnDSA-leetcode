"use strict";
function possiblyEquals(s1, s2) {
    const n = s1.length;
    const m = s2.length;
    const failed = new Set();
    const isDigit = (c) => c !== undefined && c >= "1" && c <= "9";
    function dfs(i, j, diff) {
        if (i === n && j === m)
            return diff === 0;
        const key = (i * 41 + j) * 2000 + diff + 1000;
        if (failed.has(key))
            return false;
        if (isDigit(s1[i])) {
            // s1 এর digit: সব সম্ভাব্য number try করো
            let num = 0;
            for (let k = i; isDigit(s1[k]); k++) {
                num = num * 10 + Number(s1[k]);
                if (dfs(k + 1, j, diff + num))
                    return true;
            }
        }
        else if (isDigit(s2[j])) {
            // s2 এর digit: diff উল্টো দিকে যাবে
            let num = 0;
            for (let k = j; isDigit(s2[k]); k++) {
                num = num * 10 + Number(s2[k]);
                if (dfs(i, k + 1, diff - num))
                    return true;
            }
        }
        else if (diff === 0) {
            // দুই পাশে real letter, তাই match করতে হবে
            if (i < n && j < m && s1[i] === s2[j] && dfs(i + 1, j + 1, 0))
                return true;
        }
        else if (diff > 0) {
            // s1 এগিয়ে, s2 এর letter টা wildcard এর সাথে মিলবে
            if (j < m && dfs(i, j + 1, diff - 1))
                return true;
        }
        else {
            // s2 এগিয়ে, s1 এর letter consume করো
            if (i < n && dfs(i + 1, j, diff + 1))
                return true;
        }
        failed.add(key);
        return false;
    }
    return dfs(0, 0, 0);
}
