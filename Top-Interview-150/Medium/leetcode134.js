var canCompleteCircuit = function (gas, cost) {
    let tank = 0;
    let start = 0;

    for (let i = 0; i < gas.length; i++) {
        tank += gas[i] - cost[i];

        if (tank < 0) {
            start = i + 1;
            tank = 0;
        }
    }

    let g = 0;

    for (let i = start; i < gas.length; i++) {
        g += gas[i] - cost[i];
    }

    for (let i = 0; i < start; i++) {
        g += gas[i] - cost[i];
    }

    return g >= 0 ? start : -1;
};