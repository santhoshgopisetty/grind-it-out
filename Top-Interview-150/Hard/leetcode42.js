var trap = function (nums) {
    const n = nums.length;
    let start = 0, end = n - 1;
    let lm = 0, rm = 0;
    let res = 0;
    while (start < end) {
        lm = Math.max(lm, nums[start]);
        rm = Math.max(rm, nums[end]);

        if (lm <= rm) {
            res += lm - nums[start++];
        }
        else {
            res += rm - nums[end--];
        }
    }

    return res;
};