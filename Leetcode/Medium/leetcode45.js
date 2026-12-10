var jump = function (nums) {
    let near = 0, far = 0, jumps = 0;

    while (far < nums.length - 1) {
        let fath = 0;
        for (let i = near; i <= far; i++) {
            fath = Math.max(fath, i + nums[i]);
        }
        near = far + 1;
        far = fath;
        jumps = jumps + 1;
    }

    return jumps;
};