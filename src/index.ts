const nums = [1,11,4];
function maxAdjacentDistance(nums: number[]): number {
    let maxDiff : number = 0;
    const length = nums.length ;

    for (let index = 0; index < length; index++) {
        const next = (index + 1) % length ;
        const different = Math.abs(nums[index]-nums[next])
        maxDiff = Math.max(different,maxDiff)
    }
    console.log('max diff -',maxDiff)
    return maxDiff ;
};
maxAdjacentDistance(nums)


/**
 



    const astaGhori = 360;
    const motHour = 12;
    const motMinute = 60;
    const oneSection = astaGhori / motHour; // 30 degree
    const oneMinuteDegree = astaGhori / motMinute; // 6 degree
    const oneMinHourGoDegree = oneSection / motMinute; // 0.5 degree

    const inputMinuteDegree = oneMinuteDegree * minute;


    const hourAngle =
      (hour % motHour) * oneSection + minute * oneMinHourGoDegree;
    console.log("h a", hourAngle);
    const diff = Math.abs(inputMinuteDegree - hourAngle);
    console.log(diff);

    return Math.min(diff, astaGhori - diff);









 */