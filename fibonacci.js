function fibs(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];

    let result = [0, 1];

    for (let i = 2; i < n; i++) {
        let a = result[i - 1];
        let b = result[i - 2];

        result.push(a + b);
    }

    return result;
}

console.log(`Řešení bez rekurze: ${fibs(8)}`);

function fibsRec(n) {
    console.log("Právě počítám pro n =", n);

    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    const arr = fibsRec(n - 1);
    const last = arr[arr.length - 1];
    const secondLast = arr[arr.length - 2];
    arr.push(last + secondLast);
    
    return arr;
}

console.log("Rekurzivní:", fibsRec(8));