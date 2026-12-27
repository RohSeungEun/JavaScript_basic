//26/12/27 BIT에서 배운 클래스 개념 재정리
// JavaScript: Object-Based Language
// 공유 영역인 protype 기반 상속임.
// ES6 class 문법 추가로 oop방식을 구현 가능함.

class Shape {
    // static(정적 메서드)
    // 새로하지 않고도 기존 클래스명, 메서드명으로 접근 가능함.
    static create(x, y) { return new Shape(x, y) }
    // 생성자: constructor
    constructor(x, y) {
      this.name = "Shape";    // 속성: 앞에는 this 키워드
      this.move(x, y);
    }
    // 메서드
    move(x, y) {
      this.x = x;
      this.y = y;
    }
    area() {
      return 0;
    }
  }

  // 클래스의 사용
  let s = new Shape(0, 0);  // new를 이용한 인스턴스 생성
  let s2 = Shape.create(10, 20);    // static 메서드는 new없이 사용할 수 있다.

  console.log(s)
  console.log(s.area());
  console.log(s2, s2.area());

  // 부모 클래스 상속
  // extends
  class Circle extends Shape {
    // 생성자
    constructor(x, y, radius) {
        super(x, y);    // 부모 생성자 호출
        // 자신만의 속성 설정 : this 사용
        this.radius = radius;
    }
    // 메서드 오버라이드
    area() {
      if (this.radius == 0) {
        return super.area();    // 부모의 메서드 호출 : 키워드 super
      }
      return this.radius ** 2 * Math.PI;
    }
  }

  let c = new Circle(0, 0, 10);
  console.log(c, c.area());
