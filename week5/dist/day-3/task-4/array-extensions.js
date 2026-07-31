Array.prototype.sum = function () {
    return this.reduce((acc, cur) => acc + cur, 0);
};
export {};
