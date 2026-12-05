// 26/12/06 객체 활용 복습 
// 책: JS 코딩 기술 참고/정리본 복습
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
    for(const key for keys) {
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
  for(const key for keys) {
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
  const applied = [...animal].map([key,value]) => {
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
    .map([key,value]) => {
      return `${key}:${value}`;
    }).join(',');
}
