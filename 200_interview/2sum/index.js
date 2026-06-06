var arr = [2, 5, 7, 10, 11, 12, 15];

var target = 22;

function twoSum(arr, t) {
  //
  const dep = {};

  for (let i = 0; i < arr.length; i++) {
    //
    var tar = t - arr[i];
    console.log(tar, arr[i]);

    if (dep[tar] !== undefined) {
      return [i, dep[tar]];
    }

    dep[arr[i]] = i;
    console.log("dep: ", dep);
  }

  return [];
}

const ans = twoSum(arr, target);
console.log("ans: ", ans);
