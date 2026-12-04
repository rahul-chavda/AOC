import { readGrid } from "../../utils/input.ts";

const DAY = 3;

type TreeLoc = {
  r: number;
  c: number;
};

async function part1(): Promise<number> {
  const map = await readGrid(DAY, true);

  const squares: [TreeLoc, TreeLoc, TreeLoc, TreeLoc][] = [];

  function hasTreeLoc(loc: TreeLoc): TreeLoc | null {
    if (loc.r < 0 || loc.r >= map.length || loc.c < 0 || loc.c >= map[loc.r]!.length) {
      // Out of bounds
      return null;
    }

    const cell = map[loc.r]![loc.c];
    return cell === "#" ? loc : null;
  }

  for (let r = 0; r < map.length; r++) {

    const allTreesOfRow: TreeLoc[] = [];
    for (let c = 0; c < map[r]!.length; c++) {
      if (map[r]![c] === "#") {
        allTreesOfRow.push({ r, c });
      }
    }

    for (let rowTreeIndex = 0; rowTreeIndex < allTreesOfRow.length - 1; rowTreeIndex++) {
      const firstTree = allTreesOfRow[rowTreeIndex]!;

      for (let nextTreeIndex = rowTreeIndex + 1; nextTreeIndex < allTreesOfRow.length; nextTreeIndex++) {
        const secondTree = allTreesOfRow[nextTreeIndex]!;

        const distance = secondTree.c - firstTree.c;
        if (distance > map.length - r) {
          // outbound
          break;
        }

        const thirdTreeLoc = hasTreeLoc({ r: firstTree.r + distance, c: secondTree.c });
        if (thirdTreeLoc === null) {
          // No tree at the expected location
          continue;
        }

        const fourthTreeLoc = hasTreeLoc({ r: firstTree.r + distance, c: firstTree.c });
        if (fourthTreeLoc === null) {
          // No tree at the expected location
          continue;
        }

        // console.log(`Found square with trees at (${firstTree.r}, ${firstTree.c}), (${secondTree.r}, ${secondTree.c}), (${thirdTreeLoc.r}, ${thirdTreeLoc.c}), (${fourthTreeLoc.r}, ${fourthTreeLoc.c})`);
        squares.push([firstTree, secondTree, thirdTreeLoc, fourthTreeLoc]);
      }
    }
  }

  console.log(`Found ${squares.length} squares`);
  // console.log(squares);
  return squares.length;
}

async function part2(): Promise<number> {
  const map = await readGrid(DAY, false);

  const squares: [TreeLoc, TreeLoc, TreeLoc, TreeLoc][] = [];

  function hasTreeLoc(loc: TreeLoc): TreeLoc | null {
    if (loc.r < 0 || loc.r >= map.length || loc.c < 0 || loc.c >= map[loc.r]!.length) {
      // Out of bounds
      return null;
    }

    const cell = map[loc.r]![loc.c];
    return cell === "#" ? loc : null;
  }

  for (let r = 0; r < map.length; r++) {

    for (let c = 0; c < map[r]!.length; c++) {
      if (map[r]![c] !== "#") {
        continue;
      }
      const firstTree: TreeLoc = { r, c };

      for (let remainingRow = r; remainingRow < map.length; remainingRow++) {
        for (let remainingCol = c + 1; remainingCol < map[remainingRow]!.length; remainingCol++) {
          if (map[remainingRow]![remainingCol] !== "#") {
            continue;
          }
          const secondTree: TreeLoc = { r: remainingRow, c: remainingCol };

          const distanceR = secondTree.r - firstTree.r;
          const distanceC = secondTree.c - firstTree.c;

          // console.log(`first(${firstTree.r}, ${firstTree.c})`);
          // console.log(`second(${secondTree.r}, ${secondTree.c})`);
          // console.log(`Distance R: ${distanceR}, Distance C: ${distanceC}`);

          const thirdTreeLoc = hasTreeLoc({ r: secondTree.r + distanceC, c: secondTree.c - distanceR });
          if (thirdTreeLoc === null) {
            // No tree at the expected location
            continue;
          }
          // console.log(`third(${thirdTreeLoc.r}, ${thirdTreeLoc.c})`);


          const fourthTreeLoc = hasTreeLoc({ r: thirdTreeLoc.r - distanceR, c: thirdTreeLoc.c - distanceC });
          if (fourthTreeLoc === null) {
            // No tree at the expected location
            continue;
          }
          // console.log(`fourth(${fourthTreeLoc.r}, ${fourthTreeLoc.c})`);

          squares.push([firstTree, secondTree, thirdTreeLoc, fourthTreeLoc]);
        }
      }
    }
  }

  console.log(`Found ${squares.length} squares`);
  // console.log(squares);
  return squares.length;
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
