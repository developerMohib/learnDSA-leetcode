"use strict";
{
    /**
   আমি map() আর forEach() এর মধ্যে পার্থক্য বুঝতে পারছি না। দুটো দিয়েই তো array-এর প্রতিটি element-এর উপর কাজ করা যায়। তাহলে কখন map() ব্যবহার করব আর কখন forEach() ব্যবহার করব?
   */
    const numbers = [1, 2, 3];
    const result = numbers.map((num) => {
        return num * 2;
    });
    const resultfor = numbers.forEach((num) => {
        console.log(num * 2);
    });
    console.log(result);
    console.log("for", resultfor);
}
