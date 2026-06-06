var arr = [8, 3, 10, 7, 6, 2, 4, 9, 1, 5];

function doSort(paramArr) {
  //
  const arr = [...paramArr];
  let last = arr.length - 1;

  function arrangeSort(callback = arrangeSort) {
    //
    if (last < 2) return;

    for (let i = 0; i < last; i++) {
      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
      }
    }
    console.log(arr);
    console.log("######");
    last--;

    callback();
  }
  arrangeSort();

  return arr;
}

const ans = doSort(arr);
console.log("ans: ", ans);
