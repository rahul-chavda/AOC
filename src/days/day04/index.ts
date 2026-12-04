import { readLines, sum, parseNumbers, readInput } from "../../utils/input.ts";

const DAY = 4;

function isInstructionLengthValid(barcode: string, instructionLength: number): boolean {
  for (let i = 0; i < instructionLength; i++) {
    let color = null;

    for (let b = i; b < barcode.length; b += instructionLength) {
      const barcodeColor = barcode[b];
      if (barcodeColor === '?') {
        continue;
      }
      if (color === null) {
        color = barcodeColor;
      }
      if (barcodeColor !== color) {
        return false;
      }
    }
  }
  return true;
}

async function part1(): Promise<number> {
  const barcodes = await readLines(DAY, false);

  const instructions = [];

  for (let barcode of barcodes) {
    for (let len = 1; len <= barcode.length; len++) {
      if (isInstructionLengthValid(barcode, len)) {
        instructions.push(len);
        break;
      }
    }

  }

  // console.log(instructions.length, barcodes.length)
  return sum(instructions);
}

async function part2(): Promise<number> {
  const barcode = (await readInput(DAY, false)).replaceAll('\n','');

  let noOfInstruction = 0;

  for (let len = 1; len <= barcode.length; len++) {
    if (isInstructionLengthValid(barcode, len)) {
      noOfInstruction = len;
      break
    }
  }

  return noOfInstruction;
}

// Main execution
console.log("🎄 Advent of Code - Day", DAY);
console.log("─".repeat(30));

console.time("Part 1");
const result1 = await part1();
console.timeEnd("Part 1");
console.log("Part 1:", result1);

console.log();

console.time("Part 2");
const result2 = await part2();
console.timeEnd("Part 2");
console.log("Part 2:", result2);
