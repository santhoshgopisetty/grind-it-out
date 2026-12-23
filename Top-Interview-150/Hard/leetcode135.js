var candy = function (ratings) {
    const n = ratings.length;
    const c = new Array(n).fill(1);

    for (let i = 0; i < n - 1; i++) {
        if (ratings[i] < ratings[i + 1]) {
            c[i + 1] = c[i] + 1;
        }
    }
    let res = 0;

    for (let i = n - 1; i > 0; i--) {
        if (ratings[i] < ratings[i - 1]) {
            c[i - 1] = Math.max(c[i - 1], c[i] + 1);
        }
        res += c[i];
    }
    res += c[0];
    return res;
};