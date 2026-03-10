//java script conditionals
/*function identity_sign() {
    num1 = document.getElementById("input1").value;

    if (num1 > 0) {
        document.getElementById("output").innerHTML = "it is positive";
    } else if (num1 == 0) {
        document.getElementById("output").innerHTML = "it is zero";
    } else {
        document.getElementById("output").innerHTML = "it is negative";
    }

}*/
function identity_sign() {
    num1 = document.getElementById("input1").value;
if(num1 % 2 == 0){
window.alert('It is an even number')
} else {
    window.alert('It is an odd number')
}

}


