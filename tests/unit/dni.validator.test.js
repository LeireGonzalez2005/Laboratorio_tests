// Tests unitarios de isValidDni (regla 1).
// Los casos están en la Tabla 4 del enunciado. Es una función pura: misma entrada, mismo resultado. No necesita mocks.
const Test = require("supertest/lib/test");
const isValidDni = require("../../src/utils/dni.validator");

describe("isValidDni", () => {
  Test("DNI valido con letra mayuscula",()=>{
    const dni = "12345678Z";
    const resultado = isValidDni(dni);

    const dni2 = "87654321X";
    const resultado2 = isValidDni(dni2);

    const dni3 = "00000000T";
    const resultado3 = isValidDni(dni3);

    expect(resultado).toBe(true);
    expect(resultado2).toBe(true);
    expect(resultado3).toBe(true);
    
  });

  Test("DNI valido con letra minuscula",()=>{
    const dni = "12345678z";
    const resultado = isValidDni(dni);
    expect(resultado).toBe(true);
  });

  Test("Letra de control incorrecta",()=>{
    const dni = "12345678A";
    const resultado = isValidDni(dni);
    expect(resultado).toBe(false);
  });

  Test("Longitud incorrecta",()=>{
    const dni = "1234567Z";
    const resultado = isValidDni(dni);

    const dni2 = "123456789Z"
    const resultado2 = isValidDni(dni2);
    expect(resultado).toBe(false);
    expect(resultado2).toBe(false);
  });

  Test("No es una cadena de texto",()=>{
  const dni = 12345678;
  const resultado = isValidDni(dni);

  const dni2 = null
  const resultado2 = isValidDni(dni2);

  const dni3 = undefined
  const resultado3 = isValidDni(dni3);

  expect(resultado).toBe(false);
  expect(resultado2).toBe(false);
  expect(resultado3).toBe(false);
  });



});
