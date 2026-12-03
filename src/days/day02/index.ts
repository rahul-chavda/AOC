import { readInput, sum, parseNumbers } from "../../utils/input.ts";

const DAY = 2;
const WAYPOINTS = ["r", "o", "y", "g", "b", "v"];

async function part1(programToCheck: string | undefined = undefined): Promise<number> {
  const input = programToCheck || await readInput(DAY, false);
  const program = input.split("");
  // const program = "vvvvvv".split("");


  const distanceCount = [];
  let currentWaypoint = program[0]!;

  for (const nextWaypoint of program) {
    const nextIndexWaypoint = WAYPOINTS.indexOf(nextWaypoint);
    const currentIndexWaypoint = WAYPOINTS.indexOf(currentWaypoint);

    if (nextIndexWaypoint === -1 || currentIndexWaypoint === -1) {
      console.error('Invalid program pointer');
      continue;
    }

    // console.log(`Current Waypoint: ${currentWaypoint}: ${currentIndexWaypoint} - Next Waypoint: ${nextWaypoint}: ${nextIndexWaypoint}`);

    if (currentWaypoint === nextWaypoint) {
      distanceCount.push(WAYPOINTS.length);
      continue;
    } else if (nextIndexWaypoint > currentIndexWaypoint) {
      distanceCount.push(nextIndexWaypoint - currentIndexWaypoint);
    } else {
      distanceCount.push(WAYPOINTS.length - currentIndexWaypoint + nextIndexWaypoint);
    }

    currentWaypoint = nextWaypoint;
  }

  // console.log(distanceCount);
  return sum(distanceCount);
}

async function part2(): Promise<number> {
  const input = await readInput(DAY, false);
  const program = input.split("");

  let pointer = 0;
  let referenceWaypoint = WAYPOINTS[0];

  while (pointer < program.length -1) {

    // const referenceWaypoint = program[pointer];
    const indexOfReferenceWaypoint = WAYPOINTS.indexOf(referenceWaypoint!);

    let heighestDistanceNextIndex = -1;
    let heighestDistance = 0;

    for (let i = pointer ; i < program.length; i++) {
      const indexOfWaypoint = WAYPOINTS.indexOf(program[i]!);


      const distanceFromReference = indexOfReferenceWaypoint === indexOfWaypoint ?
        WAYPOINTS.length : (indexOfWaypoint > indexOfReferenceWaypoint
          ? indexOfWaypoint - indexOfReferenceWaypoint
          : WAYPOINTS.length - indexOfReferenceWaypoint + indexOfWaypoint);

      // console.log(referenceWaypoint, distanceFromReference);

      if (distanceFromReference > heighestDistance) {
        heighestDistanceNextIndex = i;
        heighestDistance = distanceFromReference;
      }
    }

    // console.log("Heighest Distance:", heighestDistance, "Next Index:", heighestDistanceNextIndex);
    //swap
    const temp = program[pointer] ;
    program[pointer] = program[heighestDistanceNextIndex] ;
    program[heighestDistanceNextIndex] = temp ;


    referenceWaypoint = program[pointer];
    // console.log( program, referenceWaypoint, program[heighestDistanceNextIndex], heighestDistance);
    pointer++;
  }

  const rearrangedProgram = program.join("");
  // console.log("Rearranged Program:", rearrangedProgram);
  return part1(rearrangedProgram);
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
