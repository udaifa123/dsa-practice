class Node{
    constructor(name){
        this.name=name
        this.children=[]
    }
}


let root=new Node("Electronics")
let mobile=new Node("Mobiles")

root.children.push(mobile)
mobile.children.push(new Node("iPhone"))

console.log(root)