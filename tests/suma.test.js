const { suma } = require("../src/suma");

describe("Pruebas de la función suma", () => {

    // Casos correctos
    test.each([
        [5, 5, 10],
        [3, 7, 10],
        [-2, 2, 0]
    ])("%i + %i = %i", (a, b, esperado) => {
        expect(suma(a, b)).toBe(esperado);
    });

    // Casos incorrectos
    test.each([
        ["a", 5],
        [5, "b"],
        ["hola", "mundo"]
    ])("Valores inválidos (%s, %s)", (a, b) => {
        expect(() => suma(a, b)).toThrow("Error");
    });

});