"use strict";
{
    // Problem : Buy maximun icecream bar using coins
    // Explaination : buy max bar, here in array this is cost of bar
    // when someone buy one then he cost accurate cost if remain then again buy
    const costs = [1, 3, 2, 4, 1];
    const coins = 7; // 1+1+2+3
    function maxIceCream(costs, coins) {
        costs.sort((a, b) => (a - b));
        let countBar = 0;
        for (const cost of costs) {
            if (cost > coins)
                break;
            coins = coins - cost;
            countBar++;
        }
        return countBar;
    }
    console.log(maxIceCream(costs, coins));
}
