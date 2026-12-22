// Minimum Deletions for At Most K Distinct Characters

function midDeletetions(s: string , k: number): number {
    // Count frequency of each character
    const freq: { [key: string]: number } = {};
    for (const char of s) {
        freq[char] = (freq[char] || 0) + 1;
    }

    // Get frequencies and sort them in descending order
    const frequencies: number[] = Object.values(freq).sort((a: number, b: number) => b - a);

    // If we have at most k distinct characters, no deletions needed
    if (frequencies.length <= k) {
        return 0;
    }

    // Calculate the minimum deletions needed
    let deletions = 0;
    for (let i = k; i < frequencies.length; i++) {
        deletions += frequencies[i];
    }

    return deletions;
}

const s = "abcde";
const k = 2;
console.log(midDeletetions(s, k));