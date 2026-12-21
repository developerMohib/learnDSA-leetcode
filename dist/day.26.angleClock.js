"use strict";
{
    // Problem : Angle between hands of a clock
    // Topic : Given two number, hour and minute
    // calculate the degree between them, and return smallest degree
    function angleClock(hour, minute) {
        const oneMinPerDegree = 360 / 60; // 6
        const oneHourPerDegree = 360 / 12; // 30
        const oneMintueGoHourDegree = 30 / 60; // 0.5
        const angleHour = (hour % 12) * oneHourPerDegree + minute * oneMintueGoHourDegree;
        const angleMin = minute * oneMinPerDegree;
        const diff = Math.abs(angleMin - angleHour);
        return Math.min(diff, 360 - diff);
    }
    console.log(angleClock(3, 30));
}
