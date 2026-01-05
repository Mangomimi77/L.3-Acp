var str = "lemons grow on trees"
console.log(str.toUpperCase());
console.log("<br>");
console.log(str.toLowerCase());
console.log(str.startsWith("l"));
console.log("<br>");

var colors = ["black", "pink", "green", "purple", "blue"]
for (m = 0; m < colors.length; m++) {
    var text = colors[m];
    console.log(text);
}

var month;
switch (new Date().getDay()) {
    case 0:
        month = "December";
        break;
    case 1:
        month = "January";
        break;
}
console.log("Today is ", month)