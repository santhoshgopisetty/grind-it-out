var numRescueBoats = function (nums, target) {
    nums.sort((a, b) => a - b);
    let l = 0;
    let r = nums.length - 1;
    let count = 0;

    while (l <= r) {
        if (nums[l] + nums[r] <= target) {
            l++;
        }
        r--;
        count++;
    }

    return count;
};