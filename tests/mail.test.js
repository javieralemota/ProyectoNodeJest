const { verificaMail } = require("../src/mail");

describe("Verificación de Mail", () => {

    // 1. Tres mails válidos
    test.each([
        ["hola@google.com"],
        ["juan@gmail.com"],
        ["admin@yahoo.com"]
    ])("Mail válido: %s", (mail) => {
        expect(verificaMail(mail)).toBe(true);
    });

    // 2. Tres mails sin arroba
    test.each([
        ["holagoogle.com"],
        ["juangmail.com"],
        ["adminempresa.com"]
    ])("Mail inválido: %s", (mail) => {
        expect(verificaMail(mail)).toBe(false);
    });

    // 3. Mail nulo
    test("Mail nulo", () => {
        expect(verificaMail(null)).toBe(false);
    });

    // 4. Cadena vacía
    test("Mail vacío", () => {
        expect(verificaMail("")).toBe(false);
    });

});