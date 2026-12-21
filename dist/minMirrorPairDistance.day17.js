"use strict";
{
    // Minimum Absolute Distance Between Mirror Pairs
    // index distance ber korte hobe, akta array theke duita elements jader reverse soman hoy
    const arr = [12, 21, 54, 35, 45];
    function minMirrorPairDistance(arr) {
        let minDistance = Infinity;
        const reversed = arr.map((ele) => Number([...String(ele)].reverse().join("")));
        for (let i = 0; i < arr.length; i++) {
            for (let j = i + 1; j < arr.length; j++) {
                if (arr[i] == reversed[j]) {
                    minDistance = Math.min(minDistance, j - i);
                }
                ;
            }
        }
        return minDistance === Infinity ? -1 : minDistance;
    }
    console.log(minMirrorPairDistance(arr));
}
