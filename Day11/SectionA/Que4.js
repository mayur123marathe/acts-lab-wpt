var sumArr = async function(arr){

    var sum = arr.reduce((a,b) => a+b, 0)
    return sum
}

var arr = [
[1,2,3],
[3,4,5],
[7,8,9]
]

var nestedArrSum = async function(arr){
    var nestedSum = arr.map(item => sumArr(item).then(result => {return result}))
    var result = await Promise.all(nestedSum)
    console.log(result)
}

nestedArrSum(arr)

