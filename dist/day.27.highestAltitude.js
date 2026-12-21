"use strict";
{
    /**
      1732. Find the Highest Altitude
      Topic :- A road consists of points at different altitudes.
          
          given an integer array of altitude. Return the highest altitude.
          though it looks filterize which one is highest, it will be passed altitude and when reached the road and make decision it up or 0
  
          
          */
    const gain = [-4, -3, -2, -1, 4, 3, 2]; // =0
    // const gain = [-5, 1, 5, 0, -7]; // =1
    function highestAltitude(altitude) {
        let sumAlitude = 0;
        let starting = 0;
        let finalDecisionAfterReaching = 0;
        while (starting < altitude.length) {
            sumAlitude = sumAlitude + altitude[starting];
            if (sumAlitude > finalDecisionAfterReaching) {
                finalDecisionAfterReaching = sumAlitude;
            }
            starting++;
        }
        return finalDecisionAfterReaching;
    }
    console.log(highestAltitude(gain));
}
