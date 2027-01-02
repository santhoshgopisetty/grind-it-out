var secondHighest = function (s) {
    let mx1 = -1;
    let mx2 = -1;

    for (let i = 0; i < s.length; i++) {
        if (!/[a-z]/.test(s[i])) {
            if (Number(s[i]) > mx1) {
                mx2 = mx1;
                mx1 = Number(s[i]);
            }
            else if (Number(s[i]) > mx2 && Number(s[i]) < mx1) {
                mx2 = Number(s[i]);
            }
        }
    }

    return mx2;
};