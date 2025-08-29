const { add } = require("../src/stringCalculator");

describe("String Calculator - Incubyte TDD Kata", () => {
  it("returns 0 for empty string", () => {
    expect(add("")).toBe(0);
  });

  it("returns the number itself for a single value", () => {
    expect(add("1")).toBe(1);
    expect(add("42")).toBe(42);
  });

  it("sums two comma-separated numbers", () => {
    expect(add("1,5")).toBe(6);
    expect(add("3,7")).toBe(10);
  });

  it("handles multiple numbers", () => {
    expect(add("1,2,3,4")).toBe(10);
    expect(add("10,20,30")).toBe(60);
  });

  it("supports new line as a delimiter along with commas", () => {
    expect(add("1\n2,3")).toBe(6);
    expect(add("4\n5\n6")).toBe(15);
  });

  it("supports custom delimiter defined as //;<newline>", () => {
    expect(add("//;\n1;2")).toBe(3);
    expect(add("//|\n5|10|15")).toBe(30);
  });

  it("supports custom delimiter that is a regex special char (e.g., .)", () => {
    expect(add("//.\n1.2.3")).toBe(6);
    expect(add("//+\n1+2+3")).toBe(6);
  });

  it("throws for a single negative number", () => {
    expect(() => add("-1")).toThrow("negative numbers not allowed -1");
  });

  it("throws for multiple negative numbers and lists all", () => {
    expect(() => add("1,-2,3,-5")).toThrow(
      "negative numbers not allowed -2,-5"
    );
  });

  it("ignores empty tokens between delimiters", () => {
    expect(add(",,1")).toBe(1);
    expect(add("1,\n2")).toBe(3);
  });

  it("throws if a token is not a valid number", () => {
    expect(() => add("1,a,3")).toThrow("invalid number 'a'");
  });

  it("throws for bad custom delimiter header", () => {
    expect(() => add("//;\n")).toThrow("invalid number ''");
    expect(() => add("//;\n;")).toThrow("invalid number ''");
    expect(() => add("//\n1")).toThrow(
      "invalid input: empty custom delimiter"
    );
    expect(() => add("//;1;2")).toThrow(
      "invalid input: missing newline after custom delimiter"
    );
  });
});
