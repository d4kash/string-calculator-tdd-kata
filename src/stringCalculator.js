/**
 * String Calculator - Incubyte TDD Kata
 */

function escapeForRegex(ch) {
  return ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function add(numbers) {
  if (!numbers) return 0;

  let input = numbers;
  let delimiterPattern = /,|\n/;

  if (input.startsWith("//")) {
    const newlineIdx = input.indexOf("\n");
    if (newlineIdx === -1) {
      throw new Error("invalid input: missing newline after custom delimiter");
    }
    const rawDelim = input.slice(2, newlineIdx);
    if (!rawDelim) {
      throw new Error("invalid input: empty custom delimiter");
    }
    delimiterPattern = new RegExp(escapeForRegex(rawDelim), "g");
    input = input.slice(newlineIdx + 1);
  }

  const tokens = input.split(delimiterPattern).filter(t => t !== "");

  const nums = tokens.map(t => {
    const n = Number(t);
    if (Number.isNaN(n)) {
      throw new Error(`invalid number '${t}'`);
    }
    return n;
  });

  const negatives = nums.filter(n => n < 0);
  if (negatives.length) {
    throw new Error(`negative numbers not allowed ${negatives.join(",")}`);
  }

  return nums.reduce((sum, n) => sum + n, 0);
}

module.exports = { add };
