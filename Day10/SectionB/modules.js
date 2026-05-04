import fs from 'fs';

export var fibi = function printFibonacci() {
    let a = 0;
    let b = 1;
    console.log("Fibonacci sequence up to 100:");
    
    while (a <= 100) {
        console.log(a);
        let next = a + b;
        a = b;
        b = next;
    }
}

export var tableOf3 =function() {
    let tableData = "";
    for (let i = 1; i <= 10; i++) {
        tableData += `${3 * i}\n`;
    }
    fs.writeFileSync('table3.txt', tableData);

}

export var readFromDemoFile = function(){
    var str = fs.readFileSync('demo.txt')
    console.log(str.toString())
}

export var sumOflist = function(){

    var numArr = fs.readFileSync("numList.txt").toString()
    console.log(numArr.split(", ").map(num => Number(num)).reduce((acc, curr)=> acc + curr,0 ))
}


