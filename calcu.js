


document.getElementById("one").addEventListener("click", function () {
    calc("1");
});
document.getElementById("two").addEventListener("click", function () {
    calc("2");
});
document.getElementById("three").addEventListener("click", function () {
    calc("3");
});
document.getElementById("four").addEventListener("click", function () {
    calc("4");
});
document.getElementById("five").addEventListener("click", function () {
    calc("5");
});
document.getElementById("six").addEventListener("click", function () {
    calc("6");
});
document.getElementById("seven").addEventListener("click", function () {
    calc("7");
});
document.getElementById("eight").addEventListener("click", function () {
    calc("8");
});
document.getElementById("nine").addEventListener("click", function () {
    calc("9");
});
document.getElementById("zero-zero").addEventListener("click", function () {
    calc("00");
});
document.getElementById("zero").addEventListener("click", function () {
    calc("0");
});
document.getElementById("point").addEventListener("click", function () {
    calc(".");
});
document.getElementById("divide").addEventListener("click", function () {
    calc("/");
});
document.getElementById("percentage").addEventListener("click", function () {
    calc("%");
});
document.getElementById("add").addEventListener("click", function () {
    calc("+");
});
document.getElementById("substract").addEventListener("click", function () {
    calc("-");
});
document.getElementById("mul").addEventListener("click", function () {
    calc("*");
});
document.getElementById("AC").addEventListener("click", function () {
    clear();
});
document.getElementById("equalbtn").addEventListener("click", function () {
    result();
});
document.getElementById("DEL").addEventListener('click',function() {
    del();
});




function calc(val) {
    var v = document.getElementById("user-input");
    v.value = v.value + val;
}

function result() {
    try {
        var num1 = document.getElementById("user-input").value;
        var num2 = eval(num1);
        document.getElementById("user-input").value = num2;
    } catch (error) {
        document.getElementById("user-input").value = "Error";
    }
}

function clear() {
    document.getElementById("user-input").value = "";
}


function del() {
    const display = document.getElementById("user-input");
    display.value = display.value.slice(0, -1);
}