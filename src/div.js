function division(a, b) {

    if (typeof a !== "number" || typeof b !== "number") {
        throw new Error("Error");
    }

    if (b === 0) {
        throw new Error("Error");
    }

    return a / b;
}

module.exports = { division };