export const isValidTaskId = (id: string): boolean => {
    if(!/^\d+$/.test(id) || BigInt(id) <= 0n) {
        return false;
    }
    return true;
}
