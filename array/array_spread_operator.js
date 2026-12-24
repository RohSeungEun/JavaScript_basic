console.log("===== 배열 전개 연산");
 
var arr1 = ['홍길동', '장길산'];
var arr2 = ['임꺽정', '전우치'];
console.log(arr1, arr2);
// 기존 방식 합치기
var combined = [];  //  빈 배열
// 첫 번째 방법
combined = [arr1[0], arr1[1], arr2[0], arr2[1]];
console.log("combined 1:", combined);

// 두 번째 방법: concat
combined = arr1.concat(arr2);
console.log("combine 2:", combined);
// 세 번째 방법: concat
combined = [].concat(arr1, arr2);
console.log("combine 3:", combined);

// ES6 Way 
// : 간결하고 편리하게 만들 수 있음
combined = [...arr1, ...arr2]; // 각 배열의 모든 요소를 풀어 헤쳐라
console.log("ES6 combine:", combined);

// 배열의 전개
console.log("===== 배열의 전개");
console.log("원본배열:", arr1);
var [first, second, third="empty", ...others] = arr1;   // : 변수 임의로 지정해도 됨
console.log(first, second, third, others);   // 결과: 홍길동 장길산 empty []

console.log("원본배열:", combined);
var [first, second, third="empty", ...others] = combined;    
console.log(first, second, third, others);    // 결과: 홍길동 장길산 임꺽정 [ '전우치' ]

console.log("===== 객체 전개 연산")
// : 객체의 키나 값을 추출할 때 활용 가능함
var obj1 = { one: 1, two: 2, other: 0}
var obj2 = { three: 3, four: 4, other: -1}

// 기존 방식1
var combined = {
    one: obj1.one,
    two: obj1.two,
    three: obj2.hree,
    four: obj2.four,
    other: obj2.other
}
console.log("obj1", obj1);
console.log("obj2", obj2);
console.log("combined 1:", combined);

// 방법 2: Object 객체 이용
combined = Object.assign({}, obj1, obj2);
console.log("combine 2:", combined);

// 연결 순서 바꾸기
combined = Object.assign({}, obj1, obj2);
console.log("combine 3:", combined);

// ES6  Way
combined = {
    ...obj1,      // obj1의 모든 속성을 전개
    ...obj2,      // obj2의 모든 속성을 전개
}

console.log("ES6 combine:", combined);

// TODO: 전개 순서를 obj2, obj1 순서로 전개해서 결과 비교

// 객체의 전개
console.log("원본:", combined);
var { one, three, ...others } = combined;    // 변수명: oner, three는 객체의 속성과 일치해야 함
console.log(one, three, others);

// 펼침 연산자(spread operator)

// push() 등 데이터 혼란, 부수효과를 방지할 수 있다.(원본 배열 변화 x)

// 1. 각 요소를 전개
const a = [1, 2, 3];
console.log(...a);   

// 2. 배열 리터럴 전개
const numbers = [1, 2, 3];
const numbers2 = [...a];

console.log(numbers === numbers2);

const item1 = ['Onion', 'Grape', 'Cucumnumbers2er'];
const item2 = [...item1, 'Carrot'];
console.log(item2);   // [ 'Carrot', 'Onion', 'Grape', 'Cucumnumbers2er' ]


// 3. 원본 데이터 부수효과 발생 예제

// 3-1 push()로 원본 데이터 영향 받음
const arr = [10, 20, 30];
const arr2 = [40, 50, 60];

arr.push(arr2);
console.log(arr);    // [ 10, 20, 30, [ 40, 50, 60 ] ]

// push()로 인한 원본 데이터 영향 받지 않음
const arr3 = [10, 20, 30];
const arr4 = [40, 50, 60];
const arr5 = [...arr3, ...arr4];
console.log(arr5);   // [ 10, 20, 30, 40, 50, 60 ]


// 3-2 push()로 원본 배열 데이터에 영향을 준 결과
const items = ['Computer', 'Mouse', 'Headset', 'iPad'];

function testFunc(items, input) {
  if (!items.includes(input)) {
    items.push(input);
    return items;
  }
  console.log(items);
  return items;
}

testFunc(items, 'Speaker'); 
console.log(items);  // [ 'Computer', 'Mouse', 'Headset', 'iPad', 'Laptop' ]


// push()를 쓰지 않고 원본 배열 데이터 유지.
const list = ['Computer', 'Mouse', 'Headset', 'iPad'];
function testFunc2(list, input) {
  if (!list.includes(input)) {
    // list.push(item);
    const newItems = [input,...list];
    return newItems;
  }
  return list;
}

testFunc2(list, 'Speaker'); 
console.log("list result:", list);  // [ 'Computer', 'Mouse', 'Headset', 'iPad' ]

// 다차원 배열 복사가 펼침연산자가 적합하지 않은 경우 
// 참고: Javascript mdn

// 배열 복사 시 1레벨 깊이에서 동작한다.
let a1 = [[1], [2], [3]]; 
let b1 = [...a1];

b1.shift().shift();   
console.log("a1 result", a1);  //  [ [], [ 2 ], [ 3 ] ]
console.log("b1 result", b1);  //   [ [ 2 ], [ 3 ] ]


// 객체에서 전개 연산자 

// 객체 리터럴 전개
// 얕은 복사로 새로운 객체를 복사하한다.
const book = {
  title: 'The Adventures of Huckleberry Finn',
  author: 'Mark Twain',
  createdAt: '1885'  
};

const newBook = {
  title: 'The Da Vinci Code',
  author: 'Daniel Brown',
  createdAt: '2003.03.18',
  language: 'English'
};

const updatedBook = {...book, ...newBook};
console.log(updatedBook);


// 깊은 병합에서 전개 연산자
// 참고: JS 코딩 기술 - 객체 펼침 연산자

const staffInfo = {
  staff: [
    {
      name: '',
      age: 0,
      gender: ''
    }
  ],
  open: false,
  holiday: ['Monday', 'Tuesday'],
};

const newStaff = {
  ...staffInfo, 
  staff: {
    name: 'Mike',
    age: 25,
    gender: 'male',
  },
  ...staffInfo.holiday
};

console.log(staffInfo === newStaff);  // false
console.log(staffInfo.holiday, newStaff.holiday);  // true


// 펼침연산자 => 함수 사용
const movie = ['Good Will Hunting', 'Gus Van Sant', 'Matt Damon' ];

function printMovie(title, ...rest) {
  return `${title}에서 ${rest[1]} 배우가 출연했습니다.`;
}

printMovie(...movie);


const productList = ['icecream', 'bread'];

function checkItems(...items) {
  return items.indexOf('icecream') === 0 ? "포함" : "미포함" ;
}

checkItems(...productList);

// Array prototype
// * Array => Array.prototype => Object.prototype

const arr1 = [];
const obj = {};

console.log(arr1);
console.log(arr1.__proto__);             // Array(0) => Array.prototype 확인
console.log(arr1.__proto__.__proto__);   // Object   => Object.prototype 확인
console.log(arr1.prototype);             // undefined


// 배열과 객체 타입 체크 
console.log(typeof arr1);   // object
console.log(typeof obj);   // object