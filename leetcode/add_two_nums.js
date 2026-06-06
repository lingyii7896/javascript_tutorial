//

//
var addTwoNumbers = function(l1, l2) {
    let x = l1.reverse().join("");
    let y = l2.reverse().join("");

    console.log(x, y)

    let n = x*1 + y*1
    let arr = n.toString().split("").reverse()

    //console.log(arr)
    return arr
};

addTwoNumbers([0], [0])