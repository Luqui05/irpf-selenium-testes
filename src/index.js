const { Builder, By, Key } = require("selenium-webdriver");
require("geckodriver");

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

async function pegarValorDoCard(driver, titulo) {
    const card = await driver.findElement(
        By.xpath(`//mat-card[contains(., "${titulo}")]`),
    );

    const labels = await card.findElements(By.css("label.card-result-input"));

    for (const label of labels) {
        const texto = await label.getText();

        if (texto.trim() !== "") {
            return texto.trim();
        }
    }

    return "";
}

async function main() {
    const driver = await new Builder().forBrowser("firefox").build();

    try {
        await driver.get("https://www27.receita.fazenda.gov.br/simulador-irpf/");

        const campoRenda = await driver.findElement(
            By.css('input[formcontrolname="rendTributaveis"]'),
        );

        await campoRenda.click();
        await campoRenda.sendKeys(Key.CONTROL, "a");
        await campoRenda.sendKeys("300000");
        await campoRenda.sendKeys(Key.TAB);

        await driver.sleep(1000);

        const baseCalculo = await pegarValorDoCard(driver, "3. Base de cálculo");
        const aliquotaEfetiva = await pegarValorDoCard(driver, "5. Alíquota efetiva");

        console.log({
            baseCalculo,
            aliquotaEfetiva
        });
    } finally {
        await driver.quit();
    }
}

main();
