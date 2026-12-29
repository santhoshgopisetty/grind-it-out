var convert = function (s, numRows) {
    if (numRows === 1 || numRows >= s.length) return s;

    const rows = Array.from({ length: numRows }, () => []);

    let idx = 0;
    let d = 0;

    for (let c of s) {
        rows[idx].push(c);

        if (idx === 0) d = 1;
        else if (idx === numRows - 1) d = -1;

        idx += d;
    }

    return rows.map((x) => x.join("")).join("");
};