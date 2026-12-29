var strStr = function (haystack, needle) {
    if (haystack === needle) return 0;
    const m = needle.length;
    for (let i = 0; i <= haystack.length - m; i++) {
        if (haystack.substring(i, i + m) === needle) return i;
    }
    return -1;
};