<p align="center">
  <img src="./assets/logo.svg" alt="Logo" width="300"/>
  <br>
</p>
<h3 align="center">
Você no controle das suas finanças!
</h3>

<p align="center">
  <img src="https://img.shields.io/static/v1?label=dev&message=finance&color=blueviolet&style=for-the-badge"/>
  <img src="https://img.shields.io/github/license/MrRioja/dev-finance?color=blueviolet&logo=License&style=for-the-badge"/>
  <img alt="GitHub top language" src="https://img.shields.io/github/languages/top/MrRioja/dev-finance?color=blueviolet&logo=JavaScript&logoColor=white&style=for-the-badge">
  <img alt="GitHub last commit" src="https://img.shields.io/github/last-commit/MrRioja/dev-finance?color=blueviolet&style=for-the-badge">
</p>

<p align="center">
  <a href="#sobre">Sobre</a> •
  <a href="#dev-finance">Dev Finance</a> •
  <a href="#instalação">Instalação</a> •
  <a href="#tecnologias">Tecnologias</a> •
  <a href="#autor">Autor</a>  
</p>

## Sobre

Projeto criado com o intuito de criar uma aplicação básica utilizando a tríade base da web: HTML, CSS Javascript.

## Dev Finance

O Dev Finance é uma aplicação simples para controle financeiro construída com HTML, CSS Javascript.

A aplicação é extremamente simples mas atende ao objetivo de servir como um painel centralizado de controle de gastos. O usuário da aplicação registra através da página web toda a movimentação monetária que desejar e tudo será salvo para ele permanentemente em seu navegador e todo o balanço financeiro é calculado e exibido para ele, conforme ilustrado a seguir:

![Home](.github/home.png)

O registro das movimentações, seja ela de entrada ou saída, é feito através do modal abaixo que é exibido após o clique no botão `+ Nova transação` exibido logo abaixo dos cards de balanço:

![Modal de transações](.github/transaction-modal.png)

Para demonstrar a aplicação, deixo abaixo um GIF onde navego pela aplicação e realizo algumas movimentações:

![Demonstração](.github/demo.gif)

## Instalação

Antes de começar, você vai precisar ter instalado em sua máquina as seguintes ferramentas:
[Git](https://git-scm.com) e algum navegador moderno de sua preferencia. Além disso é bom ter um editor para trabalhar com o código como [VSCode](https://code.visualstudio.com/).

### 🖥️ Rodando o Front End (Web)

```bash
# Clone este repositório
$ git clone git@github.com:MrRioja/dev-finance.git

# Acesse a pasta do projeto no terminal/cmd
$ cd dev-finance

# Feito isso, basta abrir o arquivo index.html em um navegador de sua preferencia
```

### 📱 Gerando o APK Android

Este projeto agora está preparado para ser convertido em APK usando Capacitor.

```bash
# Instale dependências
npm install

# Sincronize o app web com o projeto Android
npx cap sync android

# Abra o projeto Android no Android Studio
npx cap open android
```

> Para gerar o APK, você precisa ter o Java JDK e o Android SDK/Android Studio instalados.

## Tecnologias

<img align="left" src="https://www.freepnglogos.com/uploads/html5-logo-png/html5-logo-devextreme-multi-purpose-controls-html-javascript-3.png" alt="Logo do HTML5, CSS3 e Javascript" height="75" />

<br><br><br>

## Autor

<div align="center">
<img src="https://images.weserv.nl/?url=avatars.githubusercontent.com/u/55336456?v=4&h=100&w=100&fit=cover&mask=circle&maxage=7d" />
<h1>Luiz Rioja</h1>
<strong>Backend Developer</strong>
<br/>
<br/>

<a href="https://linkedin.com/in/luizrioja" target="_blank">
<img alt="LinkedIn" src="https://img.shields.io/badge/linkedin-%230077B5.svg?style=for-the-badge&logo=linkedin&logoColor=white"/>
</a>

<a href="https://github.com/mrrioja" target="_blank">
<img alt="GitHub" src="https://img.shields.io/badge/github-%23121011.svg?style=for-the-badge&logo=github&logoColor=white"/>
</a>

<a href="mailto:lulyrioja@gmail.com?subject=Fala%20Dev" target="_blank">
<img alt="Gmail" src="https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white" />
</a>

<a href="https://api.whatsapp.com/send?phone=5511933572652" target="_blank">
<img alt="WhatsApp" src="https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white"/>
</a>

<a href="https://join.skype.com/invite/tvBbOq03j5Uu" target="_blank">
<img alt="Skype" src="https://img.shields.io/badge/SKYPE-%2300AFF0.svg?style=for-the-badge&logo=Skype&logoColor=white"/>
</a>

<br/>
<br/>
</div>
