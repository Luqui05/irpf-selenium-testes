# IRPF Selenium Testes

Projeto desenvolvido para automatizar a simulação de alíquotas efetivas do Imposto de Renda Pessoa Física no simulador da Receita Federal.

A automação acessa o simulador, preenche diferentes valores de renda tributável, coleta os resultados apresentados e realiza uma análise automatizada para identificar mudanças de alíquota, início de cobrança de imposto e possíveis anomalias.

## Requisitos

Para executar o projeto, é necessário ter instalado:

* Node.js 20 ou superior;
* npm;
* Mozilla Firefox;
* Git;
* Conexão com a internet.

As principais dependências utilizadas são:

* `selenium-webdriver`;
* `geckodriver`.

## Como usar

Clone o repositório:

```bash
git clone https://github.com/Luqui05/irpf-selenium-testes.git
```

Acesse a pasta do projeto:

```bash
cd irpf-selenium-testes
```

Instale as dependências:

```bash
npm install
```

Execute a automação:

```bash
node src\index.js
```

Durante a execução, o Selenium abrirá o navegador Firefox, acessará o simulador da Receita Federal e executará as simulações com os valores definidos no código.

Ao final, os resultados serão exibidos no terminal e salvos na pasta `resultados`.

## Saída esperada

Após a execução, o projeto deverá gerar os seguintes arquivos:

```txt
resultados/resultados.json
resultados/analise.json
```

O arquivo `resultados.json` contém os dados coletados em cada simulação, incluindo:

* renda tributável informada;
* base de cálculo;
* imposto devido;
* alíquota efetiva;
* valores originais extraídos da tela.

O arquivo `analise.json` contém a análise automatizada dos resultados, identificando situações como:

* mudança da alíquota efetiva;
* início da cobrança de imposto;
* possíveis anomalias no comportamento da alíquota.

Caso deseje testar valores diferentes, basta editar os números da lista `rendasTeste` dentro de `src/index.js`

## Utilizando outro navegador

Por padrão, o projeto utiliza o Firefox com `geckodriver`.

Caso deseje utilizar outro navegador, é necessário ajustar a criação do WebDriver no arquivo `src/index.js`.

Exemplo atual com Firefox:

```js
const driver = await new Builder().forBrowser("firefox").build();
```

Para utilizar Google Chrome:

```js
const driver = await new Builder().forBrowser("chrome").build();
```

Para utilizar Microsoft Edge:

```js
const driver = await new Builder().forBrowser("MicrosoftEdge").build();
```

Também será necessário garantir que o navegador escolhido esteja instalado na máquina e que o driver correspondente esteja disponível para o Selenium.

Para Chrome, utilize o ChromeDriver.

Para Edge, utilize o Microsoft Edge WebDriver.

## Conclusão

Este projeto automatiza testes de análise de valor limite no simulador de IRPF da Receita Federal, permitindo verificar o comportamento da alíquota efetiva conforme a renda tributável aumenta.

Além da coleta automatizada dos dados, o projeto realiza uma análise lógica dos resultados para identificar mudanças de faixa, início de imposto devido e possíveis inconsistências no comportamento da simulação.
