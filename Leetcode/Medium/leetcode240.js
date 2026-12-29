var searchMatrix = function (nums, target) {
    let r = 0;
    let c = nums[0].length - 1;

    while (r < nums.length && c >= 0) {
        if (nums[r][c] === target) return true;
        else if (nums[r][c] > target) c--;
        else r++;
    }
    return false;
};