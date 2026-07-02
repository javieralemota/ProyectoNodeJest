const { division } = require("../src/div");

describe("Pruebas de la función división", () => {

    // 1. Tres grupos de valores correctos
    test.each([
        [10, 5, 2],
        [6, 2, 3],
        [-15, -5, 3]
    ])("%i / %i = %i", (a, b, esperado) => {
        expect(division(a, b)).toBe(esperado);
    });

    // 2. Divisor cero
    test("Debe lanzar error cuando el divisor es cero", () => {
        expect(() => division(5, 0)).toThrow("Error");
    });

    // 3. Tres grupos de valores incorrectos
    test.each([
        ["a", 6],
        [5, "b"],
        ["hola", "mundo"]
    ])("Valores inválidos (%s, %s)", (a, b) => {
        expect(() => division(a, b)).toThrow("Error");
    });

});