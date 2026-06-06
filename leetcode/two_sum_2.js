/**
 * Input: nums = [2,7,11,15], target = 9
 * Output: [0,1]
 * 
 * 條件： 有可能有 0 || 負數
 * 
 */

var twoSum = function(nums, target) {
    
    let obj = {}

    let nums = nums.sort((a, b) => a - b)

    for (let i = 0; i < nums.length; i++) {
        const el = nums[i]
        //if(el <= target) {
            if (obj.hasOwnProperty(el)) {
                if (target === el * 2) {
                    console.log("Got", [obj[el], i])
                    return [obj[el], i]
                } else {
                    //do nothing
                }
            } else {
                obj[el] = i
            }
        //}
    }

    console.log(obj)

    let keyArr = Object.keys(obj)

    for (let i = 0; i < keyArr.length; i++) {
        const key = keyArr[i]
        const ifFitKey = target - key * 1 
        console.log(ifFitKey)
        console.log(obj[ifFitKey])

        if (obj[ifFitKey] !== undefined) {
            console.log("Got", obj[key], obj[ifFitKey])
            return [obj[key], obj[ifFitKey]]
        }
    }

    return []
};

//console.log( twoSum([2,7,11,15], 9) )
//console.log( twoSum([3, 2, 4], 6) )
console.log( twoSum([-3, 4, 3, 90], 0) )