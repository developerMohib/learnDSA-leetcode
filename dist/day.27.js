"use strict";
{
    /**
  1732. Find the Highest Altitude
  There is a biker going on a road trip. The road trip consists of n + 1 points at different altitudes. The biker starts his trip on point 0 with altitude equal 0.
  You are given an integer array gain of length n where gain[i] is the net gain in altitude between points i​​​​​​ and i + 1 for all (0 <= i < n). Return the highest altitude of a point.
  
  Input: gain = [-4,-3,-2,-1,4,3,2]
  
       */
    const gain = [-5, 1, 5, 0, -7];
    function highestAltitude(altitude) {
        let highestAltitude = 0;
        let sumAltitude = 0;
        let i = 0;
        while (i < altitude.length) {
            sumAltitude = sumAltitude + altitude[i];
            console.log('sum', sumAltitude);
            if (highestAltitude < sumAltitude) {
                console.log('sum', sumAltitude);
                highestAltitude = sumAltitude;
            }
            i++;
        }
        return highestAltitude;
    }
    console.log(highestAltitude(gain));
}
