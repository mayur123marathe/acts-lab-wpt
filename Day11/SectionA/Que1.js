var sumArr = async function(arr){

    var sum = arr.reduce((a,b) => a+b, 0)
    return sum
}
var arr = [1,2,3,6, 10]
sumArr(arr).then(result =>{
    console.log(result)
})