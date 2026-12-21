"use strict";
{
    // Duplicate remover from an array
    const arr = [1, 2, 1, 3, 2, 4, 5];
    const duplicateRemover = (arr) => {
        const result = [];
        for (let i = 0; i < arr.length; i++) {
            let isFound = false;
            for (let j = 0; j < arr.length; j++) {
                if (arr[i] === result[j]) {
                    isFound = true;
                    break;
                }
            }
            if (!isFound) {
                result.push(arr[i]);
            }
        }
        return result;
    };
    console.log(duplicateRemover(arr));
}
