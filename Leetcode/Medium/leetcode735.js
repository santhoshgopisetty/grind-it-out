var asteroidCollision = function (nums) {
    const stack = [];
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] > 0) {
            stack.push(nums[i]);
        }
        else {
            let destroyed = false;

            while (stack.length > 0 && stack[stack.length - 1] > 0) {
                if (stack[stack.length - 1] < Math.abs(nums[i])) {
                    stack.pop();
                }
                else if (stack[stack.length - 1] === Math.abs(nums[i])) {
                    destroyed = true;
                    stack.pop();
                    break;
                }
                else {
                    destroyed = true;
                    break;
                }
            }
            if (!destroyed) {
                stack.push(nums[i]);
            }
        }
    }

    return stack;
};