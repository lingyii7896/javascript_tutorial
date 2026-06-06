console.log("my js")

let nums = document.querySelectorAll(".numbers > li");

let add = document.querySelector(".actions > li:nth-child(1)");
let minus = document.querySelector(".actions > li:nth-child(2)");
let cal = document.querySelector(".actions > li:nth-child(3)");

let result = document.querySelector(".answer b");

//
console.log(nums[5].innerText)
console.log(add.innerText)
console.log(result.innerText)

//
for (let i = 0; i < nums.length; i++) {
    nums[i].addEventListener("click", function () {
        console.log(nums[i].innerText)

        if (result.innerText == "0") {
            result.innerText = nums[i].innerText;
        } else {
            result.innerText += nums[i].innerText;
        }
    })
}


add.addEventListener("click", function () {
    console.log("add")
    result.innerText += add.innerText;
})

cal.addEventListener("click", function () {
    console.log("cal")
    console.log(result.innerText)

    let numberA = result.innerText.split("+")[0];
    let numberB = result.innerText.split("+")[1];

    console.log(numberA, numberB)
    result.innerText = numberA * 1 + numberB * 1;
})