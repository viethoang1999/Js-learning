// primitive(nguyên thủy)
//- Number(Số)
const a = 10;
const b = 3.14;
//- String(Chuỗi)
const name = 'hoanghtv';
//- Boolean (đúng/sai)
const isFlag = true;
//- Undefined - biến chưa được gán giá trị
let x;
//-Null - giá trị " rỗng có chủ đích "
const data = null;
//-Symbol(ES6) - giá trị duy nhất
const id = Symbol("id");
//-BigInt - số rất lớn
const big = 465465746879879798764354354;
//=> so sánh theo giá trị, gán biến tạo bản sao
//--------------------------------------------------------------
// reference(tham chiếu)
//-Object
const user = {name:"hoanghtv", age:27};
//-Array
const arr = [1,2,3];
//-function
function hello(){
    console.log("hello!")
}
// => so sánh theo địa chỉ, gán biến -> không copy, mà trỏ chung
const a = {x:1};
const b = a;

b.x = 2;
console.log(a.x);// bị thay đổi theo


// *Note
//- Dùng const cho object /array không có nghĩa là bất biến
//- Muốn copy object -> dùng spread:
const a = {x:1};
const b = {...a} // copy thật


//----------------------------------
//null vs undefined == vs === copy object sâu (deep clone)

// null vs undefined
// 👉 undefined
// Biến khai báo nhưng chưa gán giá trị
// Hoặc thuộc tính không tồn tại
let a;
console.log(a); // undefined

const obj = {};
console.log(obj.name); // undefined
// 👉 null
// Giá trị rỗng có chủ đích (bạn cố tình gán)
const user = null;
// ⚠️ Điểm dễ nhầm
// typeof null; // "object" ❌ (bug lịch sử)
// typeof undefined; // "undefined"
// 💡 Khi dùng cái nào?
//     undefined → hệ thống tự gán
// null → bạn chủ động set “không có gì”
//
// 👉 Thực tế:
//
//     Nếu bạn muốn nói “không có giá trị” → dùng null
//
// 🔹 == vs ===
// 👉 == (so sánh lỏng)
// Có ép kiểu (type coercion)
0 == false      // true
"5" == 5        // true
null == undefined // true

// 👉 Nguy hiểm vì dễ gây kết quả khó đoán.
//
// 👉 === (so sánh chặt)
// Không ép kiểu
// So sánh cả giá trị + kiểu
0 === false // false
"5" === 5   // false

// 👉 Đây là cách nên dùng.
//
// 💡 Quy tắc vàng
//
// Luôn dùng ===, trừ khi bạn rất hiểu ==
//
// 🔹 Deep clone (copy object sâu)
// ❌ Copy thường (shallow copy)
const a = { user: { name: "An" } };
const b = { ...a };

b.user.name = "Binh";
console.log(a.user.name); // "Binh" ❌ bị ảnh hưởng

// 👉 Vì object con vẫn dùng chung reference.
//
// ✅ Cách 1: structuredClone (chuẩn hiện đại)
const b = structuredClone(a);

// 👉 Ưu điểm:
//
//     Deep clone thật
// Hỗ trợ tốt object, array, nested
✅ Cách 2: JSON.parse(JSON.stringify())
const b = JSON.parse(JSON.stringify(a));

// 👉 Nhược điểm:
//
//     Mất function
// Mất undefined, Symbol
// Không xử lý tốt Date, Map, Set
// ✅ Cách 3: dùng thư viện (ví dụ lodash)
import cloneDeep from "lodash/cloneDeep";
const b = cloneDeep(a);
// ⚖️ So sánh nhanh
// Cách	Deep thật	Nhược điểm
// spread {...}	❌	chỉ shallow
// structuredClone	✔️	không hỗ trợ môi trường quá cũ
// JSON trick	✔️ (giới hạn)	mất dữ liệu đặc biệt
// lodash	✔️	cần cài lib
// 🔥 Tổng kết nhanh
// null = bạn cố tình “không có”
// undefined = chưa có giá trị
// === > == (gần như luôn luôn)
// Deep clone → ưu tiên structuredClone