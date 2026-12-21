"use strict";
{
    // Problem : Minimum Cost of Buying Candies With Discount
    // A shop is selling candies at a discount. For every two candies sold, the shop gives a third candy for free.
    const arr = [6, 5, 7, 9, 2, 2];
    function minimumCost(arr) {
        // discending sorting
        let totalCost = 0;
        arr.sort((a, b) => b - a);
        for (let i = 0; i < arr.length; i++) {
            if ((i + 1) % 3 === 0)
                continue;
            totalCost = totalCost + arr[i];
        }
        return totalCost;
    }
    console.log(minimumCost(arr));
}
