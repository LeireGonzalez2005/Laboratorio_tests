// Tests unitarios de filterByThreshold y allocateSeats (reglas 6 y 7).
// Los casos están en la Tabla 5 del enunciado. Son funciones puras: no necesitan mocks.
const { filterByThreshold, allocateSeats } = require("../../src/utils/dhondt");

describe("D'Hondt", () => {
  test("Partido bajo el umbal",()=>{
    const res = filterByThreshold({chatgpt: 98, latxa: 2},0,3)
    expect(res).toEqual(["chatgpt"]);
  });

  test("Partido justo en el umbral",()=>{
    const res = filterByThreshold({chatgpt: 97, latxa: 3},0,3)
    expect(res).toEqual(["chatgpt", "latxa"]);
  });

  test("Votos en blanco como validos",()=>{
    const res = filterByThreshold({chatgpt: 60, latxa: 2},38,3)
    expect(res).toEqual(["chatgpt"]);
  });

  test("Eleccion sin ningun voto",()=>{
    const res = filterByThreshold({},38,3)
    const res2 = allocateSeats({},0,7,3)
    expect(res).toEqual([]);
    expect(res2).toEqual({});
  });

  test("Empate de cociente",()=>{
    const res = allocateSeats({chatgpt: 100, latxa: 50 },0,3,3)
    expect(res).toEqual({chatgpt:2, latxa:1});
  });

  test("Empate de votos",()=>{
    const res = allocateSeats({gemini: 10, claude: 10 },0,1,3)
    expect(res).toEqual({chatgpt:0, claude:1});
  });

  test("Reparto de los 7 escaños",()=>{
    const res = allocateSeats({ chatgpt: 40, claude: 25,deepseek: 20, gemini: 10, latxa: 5 }, 0,
      7, 3);
    expect(res).toEqual({ chatgpt: 4, claude: 2,deepseek: 1, gemini: 0,latxa: 0});
  });
  
});
