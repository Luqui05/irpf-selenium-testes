const { Builder } = require("selenium-webdriver");
require("geckodriver");

const fs = require("fs");
const path = require("path");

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

function salvarJson(nomeArquivo, dados) {
    const pasta = path.join(__dirname, "..", "resultados");

    if (!fs.existsSync(pasta)) {
        fs.mkdirSync(pasta);
    }

    fs.writeFileSync(
        path.join(pasta, nomeArquivo),
        JSON.stringify(dados, null, 2),
        "utf-8"
    );
}

async function main() {
    const driver = await new Builder().forBrowser("firefox").build();

    try {
        const resultados = [];

        for (const renda of rendasTeste) {
            console.log(`Simulando renda tributável: R$ ${renda.toFixed(2)}`);

            const resultado = await simularRenda(driver, renda);

            resultados.push(resultado);
            console.log(resultado);
        }

        const analise = analisarResultado(resultados);

        console.log("\nRESULTADOS:");
        console.table(resultados);

        console.log("\nANÁLISE AUTOMATIZADA:");
        console.table(analise);

        salvarJson("resultados.json", resultados);
        salvarJson("analise.json", analise);

        console.log("\nArquivos gerados em: resultados/resultados.json e resultados/analise.json");
    } finally {
        await driver.quit();
    }
}

main().catch((erro) => {
    console.error("Erro durante a execução da automação:");
    console.error(erro);
    process.exit(1);
});