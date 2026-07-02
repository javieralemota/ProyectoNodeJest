function suma(a, b) {

    if (typeof a !== "number" || typeof b !== "number") {
        throw new Error("Error");
    }

    return a + b;
}

module.exports = { suma };