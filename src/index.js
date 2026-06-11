const { Builder, By, Key } = require("selenium-webdriver");
require("geckodriver");

const { simularRenda } = require("./simulador");
const { analisarResultado } = require("./analise");

const rendasTeste = [
    0,
    1,
    100,
    1903.98,
    1903.99,
    1904.00,
    2826.65,
    2826.66,
    2826.67,
    3751.05,
    3751.06,
    3751.07,
    4664.68,
    4664.69,
    4664.70,
    10000,
    30000
];

async function main() {
    const driver = await new Builder().forBrowser("firefox").build();

    try {
        const resultados = [];

        for (const renda of rendasTeste) {
            const resultado = await simularRenda(driver, renda);
            resultados.push(resultado);
            console.log(resultado);
        }

        const analise = analisarResultado(resultados);
        console.log("\nANÁLISE AUTOMATIZADA:");
        console.table(analise);
    } finally {
        await driver.quit();
    }
}

main();
