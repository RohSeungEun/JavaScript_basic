// 26/12/26 고차함수 작동 방식 이해
// 참고: Javascript 코딩의 기술 참고!!

// 고차 함수 : 다른 함수를 반환 하는 함수

// 객체 선언
const building = {
  hours: '8.am - 8.pm',
  address: 'Jayhawk Blvd',
};

const manager = {
  name: 'Augusto',
  phone: '555-555-555',
};

const program = { 
  name: 'Presenting Resarch',
  room: '415',
  hours: '3 - 6',
};

const exhibit = {
  name: 'Emerging Scholarship',
  contact: 'Dyan'
};


function MergeProgramInformation (building, manager, event) {
  const { hours, address } = building;
  const { name, phone } = manager;
  const defaults = { hours, address, contact: name, phone};

  return { ...defaults, ...event };
}

// 해당 함수는 첫 번째 매개변수 building 객체를 호출함.
const programInfo = MergeProgramInformation(building, manager, program);
const exhibitInfo = MergeProgramInformation(building, manager, exhibit);


// 고차함수로 변형 (고차함수: 여러번 호출되어야 하는 함수)
// 외부 함수는 입력 매개변수로 building, manager만 갖음
// 해당 고차함수 실행 시 program 하나만 사용하는 함수 반환해야 함.
function mergeProgramInformation2 (building, manager) {
  const { hours, address } = building;
  const { name, phone } = manager;
  const defaults = { hours, address, contact: name, phone};

  return program => { 
    return { ...defaults, ...program };
  };
}

// 고차 함수 호출 =>> 매개변수에 단일 책임 부여, 반복까지 제거 안됨.
const programInfo2 = mergeProgramInformation2(building, manager)(program);
const exhibitInfo2 = mergeProgramInformation2(building, manager)(exhibit); 