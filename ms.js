function mergeSort(arr){

    if(arr.length <= 1){
        return arr;
    }

    let middle = Math.floor(arr.length / 2);

    let leftArray = arr.slice(0, middle);
    let rightArray = arr.slice(middle);

    let leftSorted = mergeSort(leftArray);
    let rightSorted = mergeSort(rightArray);

    return merge(leftSorted, rightSorted);
}

function merge(left, right){
    let resultArray = [];

    let leftIndex = 0, rightIndex = 0;
    
    while(leftIndex < left.length && rightIndex < right.length){
        if(left[leftIndex] < right[rightIndex]){
            resultArray.push(left[leftIndex]);
            leftIndex++;
        }else{
            resultArray.push(right[rightIndex]);
            rightIndex++;
        }
    }

    return resultArray.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
}

// console.log(mergeSort([1111, 112,7,1, 111, 54, 87, 12, 10, 9, 133]));