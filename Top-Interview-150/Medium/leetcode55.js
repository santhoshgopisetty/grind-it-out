var canJump = function (nums) {
    let maxJump = 0;
    let i;

    for (i = 0; i < nums.length; i++) {
        if (i > maxJump) { return false; }

        maxJump = Math.max(maxJump, i + nums[i]);
    }

    return true;
};