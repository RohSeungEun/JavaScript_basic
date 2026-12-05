// 26/12/06 JS 객체 재복습

// 2021년도 BIT 객체 학습 내용 재복습
// 1. 객체의 생성
const person = new Object();    // 빈 객체

person.name = "노승은";     // Property: 객체가 관리하는 정보
person.age = 50;           
person.showInfo = function() {
    // 일반적으로 this는 객체 자신을 가리킴.
    let message = `Name: ${this.name}, Age: ${this.age}`;
    console.log(message);
}  

person.showInfo();  // 속성 접근시 .으로 구분함.

//---------------------------------------
// 2. JSON(Java Script Object Notation) 
// 키: 값으로 작성하며, 속성은 ,로 구분함 
const person2 = { 
    name: "홍길동",
    age: 28,
    showInfo: function() {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}
person2.showInfo();

// prototype 상속
const Member = function(name, position) {
    // 함수를 생성자로 활용
    this.name = name;
    this.position = position;
}

let m1 = new Member("강백호", "PF");
let m2 = new Member("서태웅", "SF");

console.log("m1의 값:", m1);
console.log("m2의 값:", m2);

// JavaScript는 동적으로 속성/메서드를 추가할 수 있음.
m1.sayHi = function() {
    console.log(`${this.name}님이 당신을 부릅니다.`);
}
m1.sayHi();
// m2.sayHi(); -> Error 발생
// : 동적 추가된 속성, 메서드는 해당 객체에서만 활용됨.

console.log("m1의 값 결과:", m1);
console.log("m2의 값 결과:", m2);

// 원래 객체의 prototype(고유 영역)을 이용 시 
// => 해당 객체를 new한 모든 객체들이 속성을 공유할 수 있음.
// => OOP의 상속 개념을 구현이 가능함.

console.log("m1:",m1.constructor);
console.log("m2:",m2.constructor);
console.log("Member prototype:", Member.prototype); // 공유하는 속성 영역

// prototype 영역에 속성을 추가할 수 있다.
// 해당 객체를 이용 new한 모든 객체가 공유할 수 있다.
Member.prototype.introduce = function() {
    console.log(`Name: ${this.name}, Age: ${this.position}`);
}
m1.introduce();
m2.introduce();
// 나중에 속성이 추가시 공유 영역을 이용할 수 있음.
console.log("Member prototype:", Member.prototype); // 공유하는 속성 영역


//---------------------------------------
// 기존 객체들- 동적 속성 추가
String.prototype.sayHello = function() {
    return "Hello, " + this;
}
console.log("둘리".sayHello());
console.log("========== This Binding");

const testFunc = function(location) {   // : 인자값 서울이 매개변수의 값으로 들어감
    console.log(`나는 ${location}에 사는 ${this.name} 입니다.`);   // : global 영역에 name이 없어서 undefined 출력
    console.log("this는 global? ", this === global);
}
testFunc("서울");

const obj = { name: '홍길동' }   // 객체 생성
testFunc.call(obj, "서울");     // 함수 호출 시 함수 내부에 this를 obj와 연결한다.
// : this 값은 obj -> false 출력

testFunc.apply(obj, ["서울"]);  // 함수 내부의 this를 obj와 연결, 인자를 배열로 전달함

const boundTestFunc = testFunc.bind(obj);
// bind()는 함수 호출하지 않고 this가 새 객체로 연결된 새 함수를 반환
boundTestFunc("서울");   // : this === obj\


// JS 코딩의 기술 책- 추가 복습 
// 객체
// 1. key: value의 형태로 데이터 저장됨
// 2. 다양한 데이터 타입을 저장함.
// 3. 원시타입은 불변한 값을 갖음, 객체는 값을 변경함
let obj = {
  code: 1234,
  title: 'Javascript',
  isActive: false
};

console.log(typeof obj);             // object  
console.log(obj instanceof Object);  // true


//---------------------------------------
// 객체 내 메서드 사용
let car = {
  name: 'BMW',
  speed: 0,
  // 메서드 정의
  run: function() {
    console.log("run method this", this);  // this: car 객체
    return this.speed;
  },
  print: () => { 
    console.log("print method this:", this);  // this: Window 객체 undefined
  },
};

// 메서드 호출
car.run();
car.print();

// student 객체
let student = {
  name: 'Jack',
  age: 16,
  birthday: '2007-10-11',
  emotion: 'funny',
  special: {
    // 식별자 네이밍 규칙 위반된 키
    '$language': 'javascript',
    '_active': true,
    'identification-number': 5,
    '1234': true,
  }
};

console.log(student.name);       // result: Jack (마침표 표기법) 
console.log(student['name']);    // result: Jack (대괄호 표기법)


//---------------------------------------
// 3. 대괄호 표기법의 필요성 
// 1. 식별자 규칙의 허용되지 않는 문자(underScore(_), dollar($))인 경우 사용함.
console.log(student.special["identification-number"]);   // result: 5
console.log(student.special["$language"]);               // result: javascript
console.log(student.special["_active"]);                 // result: true

// * 식별자 규칙에 어긋나는 경우 마침표 표기법 접근 경우
// console.log(student.special.identification-number);   // ReferenceError: number is not defined


// 2. 변수를 속성명 사용하는 경우 
// student 객체의 emotion 속성에 접근하여 출력.
let emotion = 'name';
console.log(student.emotion);     // result: funny
console.log(student["emotion"]);  // result: funny

// student 객체의 name 속성명을 변수로 생성하여 출력.
console.log(student[emotion]);    // result: Jack
