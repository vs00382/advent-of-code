import { promises as fs } from "fs";
async function readFileAsync() {
    return fs.readFile("day1/test/input.txt", "utf8");
}
async function main() {
    const text = await readFileAsync();
    const answer = crackCode(text.split('\n'));
    console.log(answer);
}
function crackCode(codes) {
    let zeroesFound = 0;
    let currentSum = 50; // Dial starts at 50
    // And it's a circular array.
    for (const code of codes) {
        if (code.startsWith('L')) {
            currentSum -= parseInt(code.slice(1));
        }
        else if (code.startsWith('R')) {
            currentSum += parseInt(code.slice(1));
        }
        currentSum = (currentSum + 100) % 100;
        if (currentSum === 0) {
            zeroesFound++;
        }
    }
    return zeroesFound;
}
main();
//# sourceMappingURL=day-1.js.map