var fullJustify = function (words, maxWidth) {
    const res = [];
    let line = [];
    let length = 0;
    let i = 0;

    while (i < words.length) {

        // Check if the next word fits in the current line
        if (length + line.length + words[i].length > maxWidth) {

            let extraSpaces = maxWidth - length;

            // Case 1: Only one word in the line
            if (line.length === 1) {
                line[0] += " ".repeat(extraSpaces);
            }

            // Case 2: Multiple words in the line
            else {
                let spaces = Math.floor(
                    extraSpaces / (line.length - 1)
                );

                let remainder = extraSpaces % (line.length - 1);

                for (let j = 0; j < line.length - 1; j++) {

                    line[j] += " ".repeat(spaces);

                    // Give extra spaces to leftmost gaps
                    if (remainder > 0) {
                        line[j] += " ";
                        remainder--;
                    }
                }
            }

            res.push(line.join(""));

            // Reset for the next line
            line = [];
            length = 0;
        }

        // Add current word to the line
        line.push(words[i]);
        length += words[i].length;
        i++;
    }

    // Handle the last line (left justified)
    let lastLine = line.join(" ");
    let trailWidth = maxWidth - lastLine.length;

    res.push(lastLine + " ".repeat(trailWidth));

    return res;
};