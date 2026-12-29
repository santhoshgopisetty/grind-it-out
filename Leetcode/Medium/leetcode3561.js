var resultingString = function (s) {
    const stack = [];

    for (let c of s) {
        if (stack.length > 0) {
            const curr = c.charCodeAt(0) - 97;
            const prev = stack[stack.length - 1].charCodeAt(0) - 97;

            if (
                (curr + 1) % 26 === prev ||
                (prev + 1) % 26 === curr
            ) {
                stack.pop();
                continue;
            }
        }

        stack.push(c);
    }

    return stack.join("");
};