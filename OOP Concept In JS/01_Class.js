class Student{

    name = "sanskruti";

    greet(){
        return "Hello "+this.name;
    }
}
let obj = new Student();
console.log(obj.greet());
console.log(obj.name);