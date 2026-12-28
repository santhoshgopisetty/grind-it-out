var topKFrequent = function (nums, k) {
    const freq = new Map();
    const res = [];
    const bucket = [];
    const n = nums.length;

    for (let num of nums) {
        freq.set(num, (freq.get(num) || 0) + 1);
    }

    for (let [num, freqq] of freq) {
        bucket[freqq] = (bucket[freqq] || new Set()).add(num);
    }

    for (let i = bucket.length - 1; i >= 0; i--) {
        if (bucket[i]) res.push(...bucket[i]);
        if (res.length === k) break;
    }

    return res;
};