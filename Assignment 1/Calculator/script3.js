const output =
    document.getElementById("result");

function display(value) {
   output.value += value;
}
function clearScreen () {
    output.value = "";
}
function del() {
    output.value = output.value.slice (0,-1);
}
function calculate () {
    if (output.value === "") {
        output.value = "";
        return;
    }
    try {
        let result = eval(output.value);
            output.value = result;
    } catch (error) {
        output.value = "Error";
    }
} 