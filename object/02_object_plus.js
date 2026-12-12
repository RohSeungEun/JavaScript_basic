// 26/12/06 객체 활용 복습 
// 책: JS 코딩 기술 참고/정리본 복습

// 객체
// 1. key: value의 형태로 데이터 저장된다.
// 2. 다양한 데이터 타입을 저장함.
// 3. 원시타입은 불변한 값을 갖음, 객체는 값을 변경함
let obj = {
  code: 1234,
  title: 'Javascript',
  isActive: false
};
 
console.log(typeof obj);             // object  
console.log(obj instanceof Object);  // true


// 메서드 정의
// 1. 객체의 동작 또는 행동을 의미한다.
// 2. 객체 내 속성값으로 함수로 지정한다.
// 3. 단, 화살표 함수로 메서드 정의시 메서드 내부의 this가 가리키는 객체가 달라진다.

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

// getter/setter 
// getter: 인수 없음 / 속성값을 읽기 위해 사용
// setter: 인수가 하나임 / 속성값을 읽고 값을 할당하기 위해 사용
// * speed 속성과 getter/setter명과 같다면 _speed로 변경한다.(=> 같게하면 RangeError 발생)

// getter/setter 필요성 
// 1. 객체의 정보 은닉화, 호출없이 속성 접근, 속성값 검증 가능함.

let dog = {
  name: 'dubu',
  breed: 'Maltese',
  // getter
  get speed() {
    return this._speed;
  },
  // setter: 매개변수 최소 하나는 있어야 한다. 
  set speed(value) {
    if(value < 50) {
      this._speed = value;
    }
    return this._speed;
  }
};

dog.speed = 20; 

// Part3. 객체 속성 접근: 대괄호 표기법, 마침표 표기법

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

// 대괄호 표기법의 필요성 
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

// map과 펼침연산자로 객체 순회 
// map 사용 : { 키 : 값 } 컬렉션의 데이터를 자주 삭제/추가하는 경우 적합함

// 1. 객체는 순서를 보장하지 않음.
const filters = {
  color: 'black',
  breed: 'Labrador Retriever'};

function getAppliedFilters(filters) {
    const keys = Object.keys(filters);
    console.log("keys: ", keys);
    const apllied = [];
    for(const key of keys) {
      applied.push(`${key}:${filters[key]}`);
    }
    return `선택한 조건은 ${applied.join(',')}입니다.`;
}

// -------------------------
// 2. 객체 순서 보장 => 필터링 조건을 걸어 정렬함.
function getAppliedFilters2(filters) {
  const keys = Object.keys(filters);
  keys.sort(); // 키 값 정렬
  const apllied = [];
  for(const key of keys) {
    applied.push(`${key}:${filters[key]}`);
  }
 return `선택한 조건은 ${applied.join(',')}입니다.`;
}

function getAppliedFilters3(filters) {
  const applied = [];
  for(const [key, value] of filters) {
    applied.push(`${key}:${value}`);
  }
  return `선택한 조건은 ${applied.join(',')}입니다.`;
}
  
// -------------------------
// 3. map()으로 키 값 정렬/순회 
const filters2 = new map()
  .set('color', 'black')
  .set('breed', 'Labrador Retriever');

function checkFilterFunc(filters2) {
  for (const key of filters2) {
    console.log("filters2 key: ", key);
  }
}

// checkFilterFunc() RESULT 
// ['color', 'black'],
// ['breed', 'Labrador Retriever']

console.log(checkFilterFunc(filters2));

// 3. 객체- map() + 펼침연산자 사용
const animal = {
  color: 'red',
  breed: 'Labrador Retriever'
};
function sortByKey(a, b) {
  return a[0] > b[0] ? 1 : -1;  // 삼항 연산자
}

function getSortedFiltersFunc(animal) {
  const applied = Object.entries(animal).map(([key, value]) => {
    return `${key}:${value}`;
  });
  // const applied = [];
  // for (const [key, value] of [...animal].sort(sortByKey)) {
  //   applied.push(`${key}:${value}`);
  // }
  return `선택한 조건은 ${applied.join(', ')} 입니다.`;
}

// getSrotedFiltersFunc 최소화
function getSortedFiltersFunc2(animal) {
  const applied = [...animal]
    .sort(sortByKey)
    .map(([key,value]) => {
      return `${key}:${value}`
    }).join(',');
}
