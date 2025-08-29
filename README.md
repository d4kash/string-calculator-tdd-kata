# String Calculator — Incubyte TDD Kata

A minimal, TDD-focused implementation using **JavaScript** and **Jest**.

## Requirements Implemented
- Empty string => `0`
- One number => that number
- Two numbers => sum
- Any amount of numbers
- New lines `\n` as delimiters (with commas)
- Custom delimiter via `//<delim>\n<numbers>`
- Negative numbers throw: `negative numbers not allowed <list>`

## Getting Started
```bash
npm install
npm test
```

## Example
```
add("")           => 0
add("1")          => 1
add("1,5")        => 6
add("1,2,3,4")    => 10
add("1\n2,3")     => 6
add("//;\n1;2")   => 3
add("1,-2,3,-5")  => throws "negative numbers not allowed -2,-5"
```
