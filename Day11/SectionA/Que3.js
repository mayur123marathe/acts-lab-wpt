var square = async function(arr){
    var newArr = arr.map(item => item = item * item)
    console.log(newArr)
    return newArr
}

var sumArr = async function(arr){

    var sum = arr.reduce((a,b) => a+b, 0)
    return sum
}

var arr = [1,2,3,4,5]
console.log(arr)

square(arr).then(result => sumArr(result).then(result=> console.log(result)))
