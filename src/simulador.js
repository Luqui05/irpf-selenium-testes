const { By, Key, until } = require("selenium-webdriver");

const URL_SIMULADOR = "https://www27.receita.fazenda.gov.br/simulador-irpf/";

function formatarValorParaInput(valor) {
    return valor.toFixed(2).replace(".", ",");
}

function converterNumeroBrasileiro(texto) {
    if (!texto) {
        return 0;
    }

    const limpo = texto
        .replace("R$", "")
        .replace("%", "")
        .replace(/\./g, "")
        .replace(",", ".")
        .trim();

    const numero = Number(limpo);

    if (Number.isNaN(numero)) {
        return 0;
    }

    return numero;
}

async function abrirSimulador(driver) {
    await driver.get(URL_SIMULADOR);

    await driver.wait(
        until.elementLocated(By.css('input[formcontrolname="rendTributaveis"]')),
        15000
    );
}

async function preencherRendaTributavel(driver, valor) {
    const campoRenda = await driver.wait(
        until.elementLocated(By.css('input[formcontrolname="rendTributaveis"]')),
        10000
    );

    await campoRenda.click();
    await campoRenda.sendKeys(Key.CONTROL, "a");
    await campoRenda.sendKeys(Key.BACK_SPACE);
    await campoRenda.sendKeys(formatarValorParaInput(valor));
    await campoRenda.sendKeys(Key.TAB);
}

async function pegarValorDoCard(driver, titulo) {
    const xpath = `//label[contains(@class, "card-title-input") and contains(normalize-space(.), "${titulo}")]/following-sibling::label[contains(@class, "card-subtitle-input")]`;

    const elemento = await driver.wait(
        until.elementLocated(By.xpath(xpath)),
        15000
    );

    const texto = await elemento.getText();
    return texto.trim();
}

async function simularRenda(driver, renda) {
    await abrirSimulador(driver);
    await preencherRendaTributavel(driver, renda);

    await driver.sleep(800);

    const baseCalculoTexto = await pegarValorDoCard(driver, "3. Base de cálculo");
    const impostoDevidoTexto = await pegarValorDoCard(driver, "4. Imposto");
    const aliquotaEfetivaTexto = await pegarValorDoCard(driver, "5. Alíquota efetiva");

    return {
        rendaTributavel: renda,
        baseCalculo: converterNumeroBrasileiro(baseCalculoTexto),
        impostoDevido: converterNumeroBrasileiro(impostoDevidoTexto),
        aliquotaEfetiva: converterNumeroBrasileiro(aliquotaEfetivaTexto),
        valoresOriginais: {
            baseCalculo: baseCalculoTexto,
            impostoDevido: impostoDevidoTexto,
            aliquotaEfetiva: aliquotaEfetivaTexto
        }
    };
}

module.exports = {
    abrirSimulador,
    preencherRendaTributavel,
    pegarValorDoCard,
    simularRenda
};