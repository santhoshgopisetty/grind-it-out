var largestNumber = function (nums) {
    nums.sort((a, b) => (b + '' + a) - (a + '' + b));
    nums = nums.join('');
    return Number(nums) ? nums : "0"
};