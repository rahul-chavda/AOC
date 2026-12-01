import { readNumbers } from "../../utils/input.ts";

const DAY = 1;

async function part1(): Promise<number> {
  const inputs = await readNumbers(DAY, false);
  const idsMap = new Map<number, number>();

  for (const id of inputs) {
    idsMap.set(id, (idsMap.get(id) || 0) + 1);
  }

  const [gizmos, contraptions, apparatuses] = [...idsMap.entries()]
    .sort(([, countA], [, countB]) => countB - countA)

  // console.log(gizmos, contraptions, apparatuses);

  return gizmos[0] * contraptions[0] * apparatuses[0];
}

async function part2(): Promise<number> {
  const inputs = await readNumbers(DAY, false);
  const idsMap = new Map<number, number>();

  for (const id of inputs) {
    idsMap.set(id, (idsMap.get(id) || 0) + 1);
  }

  const [thingamabobs, thingamajigs, screws] = [...idsMap.entries()]
    .sort(([, countA], [, countB]) => countA - countB)

  // console.log(thingamabobs, thingamajigs, screws);

  return thingamabobs[0] * thingamajigs[0] * screws[0];

  return 0;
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
