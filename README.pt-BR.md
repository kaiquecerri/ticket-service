🇧🇷 Português · [🇺🇸 English](README.md)

# 📞 Sistema de Senhas de Atendimento

Um sistema de fila para balcões de atendimento: o visitante retira uma senha numerada (comum ou preferencial), o atendente chama a próxima e uma tela na sala de espera mostra e **anuncia por voz** a senha chamada.

**Demo no ar:** https://kaiquecerri.github.io/ticket-service/
> Para testar, abra as telas de **retirada** e de **administração** em duas abas do mesmo navegador e a **tela de chamadas** em uma terceira (veja abaixo).

![Tela de chamadas](docs/screenshots/05-call-screen.png)

## Como funciona

O app tem três telas que ficam sincronizadas entre si:

| Tela | Rota | Quem usa |
|---|---|---|
| **Retirada de senha** | `#/novasenha` | o visitante na entrada: escolhe *Comum* (`C1`, `C2`…) ou *Preferencial* (`P1`, `P2`…) e recebe um número, com a estimativa de espera |
| **Administração** | `#/administracao` | o atendente: chama a próxima senha comum ou preferencial |
| **Chamadas (TV)** | `#/chamadas` | a sala de espera: mostra a senha chamada, as últimas chamadas e as filas, e anuncia a senha por voz (português, depois inglês, depois a senha) |

| Retirada | Administração |
|---|---|
| ![Retirada](docs/screenshots/02-request.png) | ![Administração](docs/screenshots/04-admin.png) |

> **Sem backend:** as filas ficam no `localStorage` do navegador, e as telas se sincronizam pelo evento `storage`. Por isso elas só conversam entre si **no mesmo navegador** (abas do mesmo site). É um projeto de demonstração, não serve para usar em vários dispositivos ao mesmo tempo.

## Funcionalidades

- Duas filas (comum e preferencial) com numeração sequencial.
- Estimativa de tempo de espera a partir do tamanho da fila.
- Tela do atendente que chama a próxima senha de qualquer fila.
- Tela de chamadas com a senha atual, o histórico das últimas chamadas e as próximas.
- Anúncio por voz com a Speech Synthesis API do navegador.

## Tecnologias

React 19, Vite, React Router (rotas por hash), Tailwind CSS 4 e a Web Speech API.

## Rodando localmente

Requisito: Node.js 20+.

```powershell
npm install
npm run dev
```

Abra o endereço que o Vite mostrar (note o caminho `/ticket-service/`) e use as três rotas acima.

Outros scripts: `npm run build`, `npm run preview` e `npm run lint`.

## Deploy

Cada push na `main` gera o build e publica no GitHub Pages (`.github/workflows/deploy.yml`). Usei rotas por hash (`#/chamadas`) porque o GitHub Pages não serve rotas do lado do cliente de outra forma.

## Estrutura do projeto

```text
src/
├── App.jsx             início com as três entradas
├── NovaSenha.jsx       tela de retirada de senha
├── SenhaGerada.jsx     mostra a senha gerada
├── Administracao.jsx   tela do atendente (chamar próxima)
├── Chamadas.jsx        tela de chamadas (TV)
├── context/say.js      anúncio por voz
└── main.jsx            rotas
```
