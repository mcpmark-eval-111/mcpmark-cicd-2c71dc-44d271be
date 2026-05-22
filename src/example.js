// This file intentionally contains linting violations to demonstrate the workflow

const unusedVariable = "I am never used"
const message = "Hello, world!"

function greet(name) {
    const greeting = "Hi there, " + name
    return greeting
}

console.log(greet("Developer"))
