Array.prototype.last = function() {
    return this[this.length-1]
};


const nums = []
nums.last()
const isAnyElement = () => {
    if(nums.last() === undefined) {
        return -1
    }
}
console.log(isAnyElement()) // -1