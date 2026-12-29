var reverseWords = function (s) {
    let i = s.length - 1;
    let res = "";

    while (i >= 0) {
        while (s[i] === " " && i >= 0) i--;

        if (i < 0) break;

        let j = i;
        while (s[i] !== " " && i >= 0) i--;

        res += s.slice(i + 1, j + 1) + " ";
    }

    return res.trim();
};