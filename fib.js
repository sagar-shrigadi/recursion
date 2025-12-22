// fibonacci using iteration

function fib(n){
    // should return an array with n numbers of fibonnaci sequence
    let resultArray = [];
    let firstNum = 0;
    let secNum = 1;
    
    if(n < 1){
        return `Please specify a size of at least 1!`;
    }else if (n === 1){
        resultArray.push(firstNum);
        return resultArray;
    }else{
        resultArray.push(firstNum);
        resultArray.push(secNum);
        let currentIndex = 2;
        while (currentIndex < n){
            let nextNum = firstNum + secNum;
           
            firstNum = secNum;
            secNum = nextNum;

            resultArray.push(nextNum);

            currentIndex++;
        }
        return resultArray;
    }
}

console.log(fib(8));


// fibonacci using recursion 

function fibRec(n){

    if (n < 1){
        return `Please specify a size of at least 1!`;
    }

    if (n === 1){
        return [0];
    }

    if (n === 2){
        return [0, 1];
    }

    let previousSequence = fibRec(n - 1);
    let lastElementOfPreviousSequence = previousSequence[previousSequence.length - 1];
    let secondElementOfPreviousSequence = previousSequence[previousSequence.length - 2];

    let currentTerm = lastElementOfPreviousSequence + secondElementOfPreviousSequence;

    return [...previousSequence, currentTerm];
    
}

console.log(fibRec(8));