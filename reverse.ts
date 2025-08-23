function reverse(x: number): number {
    const MIN_INT_32 = -(2 ** 31);
    const MAX_INT_32 = (2 ** 31) - 1;

    if (x < 0) {
        const stringedNumber = x.toString();
        const reversedString = stringedNumber.split('').reverse();
        reversedString.pop();
        const joinedString = reversedString.join('');
        const result = parseInt('-' + joinedString);
        if (result < MIN_INT_32 || result > MAX_INT_32) {
            return 0;
        }
        return result;
    }
    const stringedNumber = x.toString();
    const reversedString = stringedNumber.split('').reverse().join('');
    const result = parseInt(reversedString);
    if (result < MIN_INT_32 || result > MAX_INT_32) {
        return 0;
    }
    return result
};



export function shouldBeReversed() {
    const result = reverse(1534236469);
    if (result !== 0) {
        throw new Error('no match');
    }
}

shouldBeReversed();