var longestValidSubarray = function (nums) {
    let res = 0;
    let sum = 0;

    for (let i = 0; i < nums.length; i++) {
        let set = new Set();
        let sum = 0;

        for (let j = i; j < nums.length; j++) {
            set.add(nums[j]);
            sum += nums[j];

            let len = j - i + 1;

            if (sum % len === 0 && !set.has(sum / len)) {
                res = Math.max(res, j - i + 1);
            }
        }
    }

    return res;
};