function mergeSort(arr) {
    if (arr.length <= 1) {
        return arr;
    }

    const mid = Math.floor(arr.length/2);
    const leftHalf = arr.slice(0, mid);
    const rightHalf = arr.slice(mid);
    return merge(mergeSort(leftHalf), mergeSort(rightHalf));
}

function merge(leftArr, rightArr) {
    let mergeArr = [];

    while (leftArr.length > 0 && rightArr.length > 0) {
        if (leftArr[0] < rightArr[0]) {
            mergeArr.push(leftArr.shift());
        } else {
            mergeArr.push(rightArr.shift());
        }
    }
    return [...mergeArr, ...leftArr, ...rightArr]
}



console.log(mergeSort([1,366,42,65,2,3]));