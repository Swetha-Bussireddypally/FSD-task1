function A(){
    this.x=100;
    this.p=500;
}
const a=new A();
console.log(a);
A.prototype.z=300;
A.prototype.q=50;
function B(){
    A.call(this);
    this.y=200;
}
B.prototype=Object.create(A.prototype);
const b=new B();
console.log(b.x);
console.log(b.z);