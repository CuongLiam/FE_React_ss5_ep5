class Rectangle{
    private width : number;
    private height : number;
    // constructor(width : number, height : number){
    //     this.width = width;
    //     this.height = height;
    // }

    getWidth() : number{
        return this.width;
    }
    getHeight() : number{
        return this.height;
    }
    getArea() : number{
        return this.width * this.height;
    }
    getPerimeter() : number{
        return (this.width + this.height) * 2;
    }

    setWidth(width : number){
        this.width = width;
    }
    setHeight(height : number){
        this.height = height;
    }
}

let rect1 = new Rectangle();

rect1.setWidth(10);
rect1.setHeight(5);

console.log(rect1.getWidth());
console.log(rect1.getHeight());
console.log(rect1.getArea());
console.log(rect1.getPerimeter());

console.log("-----");


rect1.setWidth(2);
rect1.setHeight(4);

console.log(rect1.getWidth());
console.log(rect1.getHeight());
console.log(rect1.getArea());
console.log(rect1.getPerimeter());