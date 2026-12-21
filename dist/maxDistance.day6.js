"use strict";
{
    // problem is : given two array. find the max distance from this elements those are equal and small from first array
    // example : nums1[i] <= nums2[j] distance :
    const nums1 = [55, 30, 5, 4, 2];
    const nums2 = [100, 20, 10, 10, 5];
    function maxDistance(arr1, arr2) {
        let i = 0;
        let j = 0;
        let maxDis = 0;
        while (i < arr1.length && j < arr2.length) {
            console.log(arr1[i] <= arr2[j]);
            if (arr1[i] <= arr2[j]) {
                maxDis = Math.max(maxDis, j - i);
                j++;
            }
            else {
                i++;
            }
        }
        return maxDis;
    }
    console.log(maxDistance(nums1, nums2));
    // end
}
