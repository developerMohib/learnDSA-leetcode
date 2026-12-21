"use strict";
function minMaxDifference(num) {
    const numStr = num.toString();
    let maxValue = Number.MIN_SAFE_INTEGER;
    let minValue = Number.MAX_SAFE_INTEGER;
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            // Skip same digit replacement (like 3 → 3)
            if (i === j)
                continue;
            console.log(`Trying to replace digit ${i} with ${j}`);
        }
    }
    return 0;
}
minMaxDifference(432);
