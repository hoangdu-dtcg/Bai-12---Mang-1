// Đảo ngược phần tử mảng
let arr1 = ["a", "b","d","e","f"];
// console.log(arr.length);
// Output: ["e", "d", "c", "b", "a"]
// Cách 1:
/*
    Bước 1: Tạo mảng rỗng
    Bước 2: Lấy ra phần tử cuối mảng và push vào mảng rỗng
    Bước 3: Trả ra output
*/ 
function daoNguocMang(arr) {
    let output = [];
    for(let i = arr.length - 1; i >= 0; i--){
        output.push(arr[i]);
    }

    console.log(output);
}

/* 
Cách 2: Đảo phần tử đầu và cuối của mảng

*/
function daoNguocMang2(arr) {
    for(let i = 0; i < arr.length / 2; i++){
        let temp = arr[i];
        arr[i] = arr[arr.length - 1 - i];
        arr[arr.length - 1 - i] = temp;
    }
    console.log(arr);
}

daoNguocMang2(arr1)