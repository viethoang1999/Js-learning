let name = 'hoanghtv'; // let : khai báo biến phạm vi khối {} , có thể gán lại giá trị
console.log(name);
//ex:
    let count = 0;
    count =5; //ok
if (true){
    let a = 1;
}
// console.log(a); lỗi
// => dễ gây bug vì biến “lọt” ra ngoài block.
// --------------------------------------------------------
var isReady = true;
console.log(isReady); // var: khai báo biến phạm vi hàm (cũ)
//ex:
 function test(){
     if (true){
         var x = 10;
     }
     console.log(x) // 10 (lọt ra ngoài block)
 }
// => dùng khi giá trị biến có thể thay đổi
//---------------------------------------------------------------

const age = 27;
console.log(age)
//ex:
const PI = 3.14;
 //PI=3.15 lỗi
const user = {name: "An"};
user.name = "hoanghtv";
console.log(user);
// => dùng khi bạn ko cần gán biến