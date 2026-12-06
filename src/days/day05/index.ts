import { readLines, sum, parseNumbers, readInput } from "../../utils/input.ts";

const DAY = 5;

function processAllButtons(input: string) {
  const rawButtons = input.split(' ');

  const buttons: [string, Function][] = [];

  const getNum = (str: string) => Number.parseInt(str.replace(/^\D+/g, ''));

  const LENGTH_LIMIT = 4;

  for (const rawButton of rawButtons) {
    if (rawButton.includes('bksp')) {
      buttons.push([rawButton, function (num: number) {
        const str = num.toString();
        if (str.length === 1) {
          return 0;
        }
        return Number.parseInt(str.substring(0, str.length - 1));
      }]);
    } else if (rawButton.includes('oct')) {
      buttons.push([rawButton, function (displayValue: number) {
        const octDisplayVal = displayValue.toString(8);
        if (octDisplayVal.length > LENGTH_LIMIT) {
          return displayValue;
        }
        return Number.parseInt(displayValue.toString(8));
      }]);
    } else if (rawButton.includes('*')) {
      const num = getNum(rawButton);
      buttons.push([rawButton, function (displayValue: number) {
        const newDisplayValue = displayValue * num;
        if (newDisplayValue.toString().length > LENGTH_LIMIT) {
          return displayValue;
        }
        return newDisplayValue;
      }]);
    } else if (rawButton.includes('/')) {
      const num = getNum(rawButton);
      buttons.push([rawButton, function (displayValue: number) {
        return Math.floor(displayValue / num);
      }]);
    } else if (rawButton.includes('->')) {
      const [find, replace] = rawButton.split('->');
      const findNum = getNum(find || '').toString();
      const replaceNum = getNum(replace || '').toString();

      buttons.push([rawButton, function (displayValue: number) {
        const numStr = displayValue.toString();
        return Number.parseInt(numStr.replaceAll(findNum, replaceNum));
      }]);
    } else {
      const num = getNum(rawButton);
      buttons.push([rawButton, function (displayValue: number) {
        if (displayValue === 0) {
          return num;
        }
        const newDisplayValue = displayValue.toString() + num.toString();
        if (newDisplayValue.length > LENGTH_LIMIT) {
          return displayValue;
        }
        return Number.parseInt(newDisplayValue);
      }]);
    }
  }

  return buttons;
}

async function part1(): Promise<number> {
  const input = await readInput(DAY, false);

  const availableButtons = processAllButtons(input);

  const displayValueLogs: Map<number, string[]> = new Map([[0, []]]);

  const MAX_BUTTON_PRESS = 3;

  for (let i = 0; i < MAX_BUTTON_PRESS; i++) {
    for (let [displayValue, btnPressLog] of displayValueLogs) {
      if (btnPressLog.length >= MAX_BUTTON_PRESS) {
        break;
      }
      for (let btn of availableButtons) {
        const [btnName, btnFn] = btn;

        const newDisplayValue = btnFn(displayValue);
        if (!displayValueLogs.has(newDisplayValue)) {
          displayValueLogs.set(newDisplayValue, [...btnPressLog, btnName]);
        }
      }
    }
  }


  console.log([...displayValueLogs.keys()].sort());

  return sum([...displayValueLogs.keys()]);
}

async function part2(): Promise<number> {
  const input = await readInput(DAY, false);

  const availableButtons = processAllButtons(input);

  const displayValueLogs: Map<number, string[]> = new Map([[0, []]]);

  let previousLogLength;
  do {
    previousLogLength = displayValueLogs.size;
    for (let [displayValue, btnPressLog] of displayValueLogs) {
      for (let btn of availableButtons) {
        const [btnName, btnFn] = btn;

        const newDisplayValue = btnFn(displayValue);
        if (!displayValueLogs.has(newDisplayValue)) {
          displayValueLogs.set(newDisplayValue, [...btnPressLog, btnName]);
        }
      }
    }
  } while (previousLogLength === displayValueLogs.size);

  console.log([...displayValueLogs.keys()]);
  return sum([...displayValueLogs.keys()]);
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
