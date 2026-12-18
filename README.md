# LANCER pt-BR — módulo de tradução para Foundry VTT v13

Tradução completa para **Português (Brasil)** do sistema original [`Eranziel/foundryvtt-lancer`](https://github.com/Eranziel/foundryvtt-lancer) **3.1.3**, entregue como módulo instalável (`lancer-ptbr` 1.0.0). Não substitui o sistema: o LANCER original continua instalado e este módulo injeta a tradução em tempo de execução e nos compêndios `world.*` criados pelo próprio sistema.

> Projeto não oficial. LANCER é propriedade da Massif Press e este módulo é publicado sob a *Lancer Third Party License*. O código derivado do sistema original segue a GNU GPLv3 (veja `LICENSE`).

## Instalação

### Pelo Foundry (recomendado)

1. Em **Configurações → Módulos de Jogo → Instalar Módulo**, cole a URL do manifesto:
   `https://github.com/SrRaven/foundryvtt-lancer-ptbr-module/releases/latest/download/module.json`
2. Clique em **Instalar**. O Foundry baixa `module.zip` (~0,44 MB) e extrai para `Data/modules/lancer-ptbr/`.
3. Verifique se o sistema **LANCER** (`lancer` 3.1.3) está instalado e ativo.
4. Ative **LANCER pt-BR** nas configurações do mundo.
5. Opcional: em **Configurações → Configurar Configurações → Idioma**, selecione **Português (Brasil)**. A tradução também é aplicada com o Foundry em inglês, porque o módulo mescla o dicionário pt-BR em `game.i18n.translations` nos hooks `init` e `i18nInit`.

### Manual

Baixe `module.zip` na release, extraia em `Data/modules/lancer-ptbr/` de modo que `Data/modules/lancer-ptbr/module.json` exista, e ative o módulo no mundo.

## O que é traduzido

| Área | Cobertura | Como funciona |
|---|---:|---|
| Interface i18n | 1.206 folhas / 65.848 bytes em `lang/pt-BR.json` | Mesclado em `game.i18n.translations` (`TYPES`, `lancer`, `LANCERINITIATIVE`). |
| Templates Handlebars | 38 de 59 templates (os 38 que diferem do original) | Compilados no `init` e instalados como getters em `Handlebars.partials["systems/lancer/templates/..."]`; o `preloadTemplates()` do sistema não sobrescreve. |
| Dados de compêndio | 9 pacotes, 780 entradas, 81 JSONs de origem | `scripts/module.mjs` descobre o chunk `comp-builder-*.mjs` do sistema via `systems/lancer/system.json` → `lancer.mjs` e chama `importCP(cp, cb)` em cada pacote. Roda só para GM, na primeira carga ou quando a versão instalada difere de 1.0.0. |
| Tours | 5 arquivos / 72 strings | `tourI18n` mesclado em `translations`; cobre `lcp`, `pilot-import`, `npc`, `combat` (os 4 tours registrados pelo sistema 3.1.3). `attack-dialog.json` é traduzido no módulo, mas o sistema original não registra esse tour. |
| Textos fixos em TS/Svelte | 779 chaves novas do fork: 603 frases exatas + 101 padrões com `{placeholders}` | Overlay opcional em runtime: tradutor de nós de texto/atributos dentro de janelas LANCER (`MutationObserver` + hook `renderChatMessageHTML`) e patch de `ui.notifications.info/warn/error`. Desative em **Configurações do Módulo → Traduzir textos fixos da interface (runtime)**. |
| Macros | 25 macros + 2 pastas | Compêndio próprio do módulo `modules.lancer-ptbr.core_macros` (LevelDB). |
| Diário | 1 journal / 4 páginas | Compêndio próprio do módulo `modules.lancer-ptbr.lancer_info` (LevelDB). |

### Pacotes de dados incluídos

| Pacote | Versão | Entradas |
|---|---:|---:|
| core (Livro Básico) | 3.1.7 | 506 |
| long-rim | 1.2.2 | 46 |
| wallflower | 2.1.0 | 40 |
| ktb | 1.2.4 | 29 |
| osr | 1.2.0 | 20 |
| dustgrave | 1.4.0 | 93 |
| ssmr | 1.7.0 | 15 |
| ows | 1.0.0 | 17 |
| sotw | 1.0.2 | 14 |
| **Total** | | **780** |

Após a importação o módulo grava:

- `lancer.coreDataVersion` = `"3.1.7"` (versão dos dados do livro básico traduzidos);
- `lancer.installedLCPs` = `{ index: [...] }` com os manifestos dos 8 pacotes não-core (mesma regra de `LCPIndex.updateManifest`: substitui por `name` + `author`);
- `lancer.tagConfig` é atualizado pelo próprio `importCP` do sistema;
- `lancer-ptbr.installedVersion` = `"1.0.0"` e `lancer-ptbr.lastImport` = `{ at, moduleVersion, systemVersion, coreDataVersion, packs: 9, entries: 780 }`.

Os documentos existentes são atualizados pelo LID (`system.lid`) ou nome, preservando `_id` e pasta; itens com LID igual nos compêndios `world.mech-items`, `world.pilot-items`, `world.npc-items`, `world.player-actors`, `world.npc-actors` e `world.status-items` são regravados em pt-BR.

## Reimportação

- **Automática:** na primeira carga de um mundo sem `lancer.coreDataVersion`, ou quando `lancer-ptbr.installedVersion` não é `1.0.0`.
- **Forçada:** ative **Configurações do Módulo → Reimportar dados pt-BR ao carregar** e recarregue o mundo como GM. A opção volta para `false` após o sucesso.
- **Limpar e reinstalar manualmente:** pelo Gerenciador de Compêndios do LANCER, limpe os dados e recarregue; como `coreDataVersion` fica vazio, o módulo reimporta os 9 pacotes.

A importação é sequencial (core → long-rim → wallflower → ktb → osr → dustgrave → ssmr → ows → sotw) e mostra notificação de progresso. Em caso de erro, o módulo registra `console.error`, mostra notificação permanente de erro e não marca a versão como instalada, para tentar de novo no próximo carregamento.

## Limites conhecidos

- **Textos fixos do sistema:** o bundle original `3.1.3` não chama `game.i18n` para várias strings de TS/Svelte (HUDs de dano/precisão, avisos, partes de fichas e do gerenciador de LCP). O overlay em runtime cobre as strings mapeadas no dicionário (603 frases exatas + 101 padrões), inclusive dentro de janelas e cartões de chat LANCER, mas não altera o HTML persistido em mensagens antigas de chat nem conteúdos gerados antes da ativação do overlay. Textos compostos dinamicamente fora do dicionário, `DialogV2` do Foundry e canvas continuam em inglês.
- **Idioma:** o módulo mescla o dicionário pt-BR, mas não muda `game.i18n.lang`; selecionar **Português (Brasil)** nas configurações do Foundry também traduz rótulos nativos do Foundry para pt-BR.
- **Packs estáticos:** macros e diário traduzidos ficam nos compêndios do módulo (`modules.lancer-ptbr.core_macros`, `modules.lancer-ptbr.lancer_info`). Os compêndios originais do sistema (`systems.lancer.core_macros` e `systems.lancer.lancer_info`) continuam em inglês, porque pertencem ao sistema. Use os do módulo.
- **Tour `attack-dialog`:** traduzido nos arquivos do módulo, porém não registrado pelo sistema 3.1.3 no `init`; não aparece como tour.
- **Download:** `module.zip` deve ser baixado pela release; o tamanho exato e o SHA-256 estão na página da release e em `release-info.json` no repositório.
- **Validação:** os arquivos foram validados estaticamente em Node.js 24.14.1 (schema do manifesto, contagens de folhas/chaves, compilação dos 38 templates, descoberta de `importCP` em cópia local do bundle 3.1.3 e simulação da importação dos 9 pacotes com stubs de `game.settings`, `ui.notifications` e `importCP`). **Não foi executado teste em instância viva do Foundry VTT v13.**

## Estrutura do módulo

```
module.json
scripts/module.mjs       ESM: i18n, templates, overlay, descoberta/importação, settings
lang/pt-BR.json          idioma Foundry (pt-BR)
lang/pt-BR.mjs           mesmo dicionário como ESM
lang/overlay.mjs         dicionário runtime EN→pt-BR (gerado)
data/packs.mjs           os 9 IContentPack traduzidos (999.150 bytes)
data/template-sources.mjs fontes dos 38 templates (gerado)
data/tours.mjs           tourI18n + localizations
data/macros.mjs          espelho das macros (referência)
data/journal.mjs         espelho do diário (referência)
templates/               38 .hbs traduzidos (espelho de public/templates)
tours/                   5 JSONs traduzidos
packs/core_macros/       LevelDB — 25 macros + 2 pastas
packs/lancer_info/       LevelDB — 1 diário + 4 páginas
LICENSE                  GPLv3 (sistema original)
```

## Créditos

- Sistema original: Eranziel, BoltsJ, Whitespine, Valkyrion, Kuenaimaku, dodgepong, Grygon, SohumB e colaboradores.
- Tradução pt-BR: SrRaven, com dados do livro básico 3.1.7 e expansões Massif Press convertidos para `IContentPack`.
- Publicação do módulo: `https://github.com/SrRaven/foundryvtt-lancer-ptbr-module`.
