var arr = [8, 3, 10, 7, 6, 2, 4, 9, 1, 5];
var target = 8;

//
function doTest(originArr, target) {
  const arr = [...originArr].sort((a, b) => a - b);
  console.log(arr);

  let left = 0;
  let right = arr.length - 1;
  const ans = [];

  while (left < right) {
    //
    let sum = arr[left] + arr[right];

    if (sum >= target) {
      right--;
    } else {
      ans.push([arr[left], arr[right]]);
      left++;
      right--;
    }
  }

  return ans;
}

const x = doTest(arr, target);
console.log("X: ", x);
