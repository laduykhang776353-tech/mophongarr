// Nối mảng (dùng vòng lặp)
var a = [1, 2, 3];
var b = [4, 5];
var c = [];
var k = 0;

for (var i = 0; i < a.length; i++) {
    c[k] = a[i];
    k++;
}

for (var i = 0; i < b.length; i++) {
    c[k] = b[i];
    k++;
}

console.log(c); // [1, 2, 3, 4, 5]

//  Tìm kiếm phần tử
var arr = [10, 20, 30, 40];
var x = 30;
var pos = -1;

for (var i = 0; i < arr.length; i++) {
    if (arr[i] === x) {
        pos = i;
        break;
    }
}

console.log(pos); // 2

//  Kiểm tra sự tồn tại
var arr = ["Nam", "Lan", "Hùng"];
var name = "Lan";
var found = false;

for (var i = 0; i < arr.length; i++) {
    if (arr[i] === name) {
        found = true;
        break;
    }
}

console.log(found); // true

//  Đảo ngược thứ tự mảng
var arr = [1, 2, 3, 4];
var n = arr.length;

for (var i = 0; i < n / 2; i++) {
    var temp = arr[i];
    arr[i] = arr[n - 1 - i];
    arr[n - 1 - i] = temp;
}

console.log(arr); // [4, 3, 2, 1]

//  Chuyển đổi giữa chuỗi và mảng (nguyên thủy)
// Chuỗi → Mảng
var str = "Nam,Lan,Hùng";
var arr = [];
var word = "";
var index = 0;

for (var i = 0; i < str.length; i++) {
    if (str[i] !== ",") {
        word += str[i];
    } else {
        arr[index] = word;
        index++;
        word = "";
    }
}
arr[index] = word;

console.log(arr);

// Mảng → Chuỗi
var arr = ["Nam", "Lan", "Hùng"];
var str = "";

for (var i = 0; i < arr.length; i++) {
    str += arr[i];
    if (i < arr.length - 1) {
        str += "-";
    }
}

console.log(str); // Nam-Lan-Hùng