var lengthOfLastWord = function (s) {
    let i = s.length - 1;
    let count = 0;

    while (i >= 0 && s[i] === " ") i--;
    while (i >= 0 && s[i] !== " ") { count++; i--; }

    return count;
};


// var lengthOfLastWord = function(s) {
//     let prev = 0;
//     for (let i = 0; i < s.length; i++) {
//         while (i < s.length && s[i] === " ") { i++; }
//         let count = 0;
//         while (i < s.length && s[i] !== " ") {count++; i++;}
//         if (count > 0) prev = count;
//     } 
//     return prev;
// };