var solution = function (isBadVersion) {
    return function (n) {
        let lo = 1, hi = n;
        while (lo < hi) {
            const mid = (lo + hi) >>> 1;
            if (isBadVersion(mid)) {
                hi = mid;      // the first bad one is mid or earlier
            } else {
                lo = mid + 1;  // it is after mid
            }
        }
        return lo;
    };
};