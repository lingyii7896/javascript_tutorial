function findPossibilities(A, B) {
  //
  A.sort((a, b) => a - b);

  //
  let result = [];
  let left = 0;
  let right = A.length - 1;

  while (left < right) {
    let sum = A[left] + A[right];

    if (sum < B) {
      result.push([A[left], A[right]]);
      left++;
      right--;
    } else {
      right--;
    }
  }

  return result;
}

//時間複雜度： O(nlogn)

//下一階段甚麼時候會通知
//還有幾個階段
//沒上會不會說
