> **Versão enxuta (0.8.5)**: 9 arquivos na raiz, gerados por `scripts/build-enxuto.mjs` a partir do código-fonte organizado.
> `app.js` junta todos os módulos de `js/` e o Dexie; o `index.html` traz os CSS e as fontes embutidos. Para mudar o app, edite o código-fonte e gere de novo.

# MeuAuto

PWA para organizar a vida de veículos: manutenções, abastecimentos, gastos, documentos, diário e viagens.
Sem cadastro, sem servidor, sem telemetria. Todos os dados ficam no aparelho (IndexedDB).

## Estado atual: Fase 8 (acabamento)

Fase 8:
- Planos de manutenção desligados a pedido (`js/features.js`): saem a aba Planos, os alertas de planos e a próxima manutenção por plano. O Início passa a usar a "próxima prevista" informada nos serviços e os lembretes; "Registrar feito" encerra a previsão antiga. Planos já salvos continuam no banco e no backup, e religar a opção traz tudo de volta.
- Sem o quadro azul ao tocar; o contorno de foco aparece só para quem usa teclado.
- Cores fixas em grafite e laranja (sem seletor de paletas, a pedido).
- Visual no estilo do MeuMimo Pet: fundo claro esverdeado, cartões brancos com borda fina e cantos de 18 px, títulos em Fraunces e texto em Inter (fontes incluídas em `vendor/fonts`, subconjunto latino, ~85 KB, licença SIL OFL), cartão de destaque com gradiente escuro, abas em pílula e modo escuro em preto puro.
- Início reorganizado como a agenda do Pet: cabeçalho com avatar e nome do veículo, manutenções vencidas em cartões com borda vermelha e botão "Registrar feito", a próxima manutenção no cartão escuro, gastos e consumo lado a lado, ações rápidas e abas Próximas/Histórico.
- Manutenção, Abastecer, Gastos e Relatórios no mesmo padrão do Início: cartão de destaque com o número principal e os botões de ação, indicadores lado a lado e listas em cartões. Com foto, o Início mostra o veículo em destaque.
- Ícones Lucide em blocos coloridos por seção (garagem, manutenção, abastecimento, gastos, documentos, diário, viagens, relatórios, alertas, backup). Ícone do app em grafite e laranja.
- Formulários e confirmações viram folhas que sobem de baixo no celular (com animação desligada se o sistema pede menos movimento).
- Toast com "Desfazer" depois de excluir manutenção, plano, abastecimento, despesa, documento, ocorrência, viagem, lembrete e ao arquivar veículo (`js/services/undoService.js` compara o banco antes e depois e devolve só o que mudou). As confirmações continuam.
- Selos de situação com fundo suave e texto colorido (contraste AA também no escuro); cor da barra do sistema acompanha o tema.
- Coluna de leitura de até 600 px no celular/tablet e 760 px no computador, com menu lateral.
- Revisão de acessibilidade: axe-core sem violações WCAG 2.1 A/AA em todas as telas, nos temas claro e escuro, e nos formulários; contrastes conferidos (texto ≥ 4,5:1).

### Fase 7 (backup e restauração)

- Tela Backup (Mais > Backup): gera um .zip com todos os dados e anexos, para baixar ou compartilhar (no celular, quando o navegador permite).
- Restauração com validação do arquivo, resumo antes de restaurar (data, veículos, registros do backup comparados com os atuais), opção de baixar os dados atuais antes e dupla confirmação quando há dados no aparelho.
- Restauração numa transação única: se falhar, nada muda.
- Painel avisa quando nunca houve backup ou quando o último tem mais de 30 dias.
- Migração de dados antigos (localStorage `meucarro:v1`): não se aplica, o app foi criado do zero.

### Formato do backup (versão 1)

    meuauto-backup-AAAA-MM-DD-HHMM.zip
      manifest.json        format "meuauto-backup", formatVersion 1, schemaVersion, appVersion, createdAt, contagem por tabela
      data.json            { "tables": { owners, vehicles, odometers, maintenance, maintenancePlans, fuelRecords,
                             expenses, documents, occurrences, trips, reminders, attachments, settings } }
      attachments/<id>.<ext>   conteúdo de cada anexo; o registro em data.json aponta para ele no campo "file"
      LEIA-ME.txt

O ZIP é gravado sem compressão (fotos e PDFs já são comprimidos) por um módulo próprio (`js/zip.js`, com CRC32). Na leitura, o app aceita também ZIP compactado (deflate) quando o navegador tem `DecompressionStream`.

### Como funciona a restauração

1. Leitura e validação, sem tocar no banco: confere se é ZIP, a integridade (CRC) de cada arquivo, o `manifest.json` (formato e versão; backups de versão mais nova do app são recusados), as tabelas, identificadores sem repetição, contagens iguais às do manifesto, alertas sem chave duplicada e a presença do arquivo de cada anexo com o tamanho certo. Registros que apontam para veículo ausente geram aviso, não erro.
2. Resumo na tela e confirmação. Se o aparelho tem dados, o app oferece baixar um backup deles e pede uma segunda confirmação.
3. Uma transação `rw` do IndexedDB sobre todas as tabelas: limpa cada tabela e grava os registros do backup. Qualquer erro (falta de espaço, chave duplicada) aborta a transação e o banco volta ao estado anterior.
4. Depois: recria o proprietário padrão se faltar, recalcula os alertas para a data de hoje, aplica o tema e o veículo ativo do backup.

Para formatos futuros, `upgradeBackupData()` em `js/services/backupService.js` converte backups antigos passo a passo.

### Fase 6 (documentos, anexos, diário e viagens)

- Anexos (fotos e PDFs) como Blob no IndexedDB, em manutenções, despesas, documentos e ocorrências: fotos reduzidas a 1600 px, PDF até 10 MB, visualização, abrir, baixar, excluir e aviso de espaço.
- Documentos: IPVA, licenciamento, seguro, multas, CNH (ligada ao proprietário, sem veículo) e outros, com emissão, vencimento, valor, situação informada pelo usuário e alerta com antecedência configurável.
- Diário: ocorrências (ruído, impacto, luz no painel...) com sintomas, fotos e ligação à manutenção que resolveu; linha do tempo do veículo com filtros.
- Viagens: destino, datas, km de saída e chegada, distância e despesas associadas (que continuam contando nos gastos).

### Fase 5 (abastecimento e despesas)

Fase 5:
- Abastecimento: data, km, combustível, litros (kWh no elétrico), preço, total (o terceiro valor é calculado), tanque cheio ou parcial, posto. O km precisa ficar entre o abastecimento anterior e o seguinte.
- Consumo só entre tanques cheios consecutivos; parciais entram nos litros do trecho e nos gastos. Preço médio ponderado e custo de combustível por km.
- Despesas por categoria e forma de pagamento, com vínculo opcional a manutenção ou abastecimento (não soma duas vezes). Filtros por período e categoria.
- Relatórios com Chart.js local: gasto do período, custo por km, total investido, gastos mensais, por categoria, anuais, evolução do consumo e frequência de manutenção, cada um com explicação do cálculo.

### Fase 4 (manutenção)

Fase 4:
- Catálogo com 24 itens explicados em linguagem simples (o que é, para que serve, por que precisa de atenção, sinais de desgaste). Sem intervalos de fábrica: o usuário define, com aviso para consultar o manual.
- Planos por km e/ou meses, com margens de aviso e a última realização (informada ou vinda dos serviços ligados ao plano).
- Semáforo: em dia, atenção, vencido, sem registro; considera km e data e vale o pior.
- Histórico de serviços: tipo, categoria, data, km, valor, oficina, descrição, peças, observações e próxima prevista.
- Motor de alertas centralizado (`reminderService`), recalculado a cada alteração, sem duplicar (`dedupeKey` único).
- Central de alertas por veículo ou de todos, lembretes manuais e exportação para calendário (.ics).

### Fase 3 (garagem e painel)

Fase 3:
- Garagem com vários veículos: cadastrar (campos mudam conforme a categoria), editar, foto reduzida para 1600 px, arquivar/restaurar, excluir com contagem dos registros afetados, trocar o veículo ativo.
- Quilometragem em tabela própria (`odometers`): valor menor que o atual só entra como correção confirmada; leituras corrigidas ficam no histórico mas deixam de contar.
- Painel por veículo: foto, km, situação geral, gastos do mês, consumo médio, próximas manutenções, documentos a vencer, ações rápidas e últimas atividades.
- Testes de serviço com IndexedDB simulado (`fake-indexeddb`, só em desenvolvimento): isolamento entre veículos, exclusão em cascata, correção de km.

### Fase 2 (fundação técnica)

Pronto:
- Estrutura modular em ES Modules, sem etapa de build.
- Banco IndexedDB com Dexie 4.4.7 (local em `vendor/`), esquema v1 com 13 tabelas e índices `[vehicleId+...]`.
- Migrações versionadas em `js/migrations.js`.
- Rotas por hash (`#inicio`, `#garagem`...), navegação inferior no celular e lateral a partir de 900 px.
- Componentes: modal, toast, estado vazio, campo de formulário, selo do semáforo, seletor de veículo.
- Tema claro, escuro e automático (salvo no banco).
- Configurações: aviso de dados locais, espaço usado, pedido de armazenamento persistente, contagem por tabela.
- PWA: manifest, ícones, Service Worker com cache versionado só dos arquivos do app, `offline.html`, atualização só quando o usuário toca em "Atualizar".
- Cálculos puros com testes: semáforo de manutenção, consumo entre tanques cheios, custo por km, soma sem dupla contagem.

Todas as 8 fases implementadas. Publicação no GitHub Pages só com autorização.

## Rodar localmente

Qualquer servidor estático serve, por exemplo:

    python3 -m http.server 8000

Abra http://localhost:8000/. O Service Worker exige `localhost` ou HTTPS.

## Testes

    npm test

Usa o test runner nativo do Node (18+). Rode `npm install` antes: a única dependência é `fake-indexeddb`, usada só nos testes.

## Publicar no GitHub Pages

Todos os caminhos são relativos, então o app funciona em subdiretório (ex.: `usuario.github.io/meuauto/`).
Ao publicar uma versão nova, aumente `CACHE_VERSION` em `sw.js` e `APP_VERSION` em `js/version.js`.

## Seus dados

Ficam só no navegador deste aparelho. Limpar os dados do navegador, trocar de aparelho ou falta de espaço podem apagá-los.
Faça backups periódicos em Mais > Backup. O navegador não garante armazenamento permanente.

## Licenças de terceiros

- Dexie.js: Apache 2.0 (`vendor/DEXIE-LICENSE.txt`)
- Ícones Lucide: ISC (`vendor/LUCIDE-LICENSE.txt`)
- Chart.js 4.6.3: MIT (`vendor/CHARTJS-LICENSE.md`)
- Fontes Inter e Fraunces (via Fontsource 5.x): SIL Open Font License 1.1 (`vendor/fonts/INTER-LICENSE.txt`, `vendor/fonts/FRAUNCES-LICENSE.txt`)

## Versão enxuta para o GitHub (9 arquivos)

`npm run build:enxuto` gera em `dist-enxuto/` uma cópia do app com 9 arquivos na raiz, para subir pelo celular: `app.js` (todos os módulos e o Dexie, juntados com esbuild, só em desenvolvimento), `index.html` com os CSS e as fontes embutidos, `sw.js`, `manifest.webmanifest`, `chart.umd.js`, 3 ícones e este README com as licenças. O código-fonte organizado continua sendo a fonte da verdade.


## Licenças de terceiros (texto completo)

### Dexie

```
Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "{}"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright {yyyy} {name of copyright owner}

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
```

### Chart.js

```
The MIT License (MIT)

Copyright (c) 2014-2024 Chart.js Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

### Lucide

```
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Inter

```
Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter) Inter-Italic[opsz,wght].ttf: Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```

### Fraunces

```
Copyright 2020 The Fraunces Project Authors (github.com/undercasetype/Fraunces) Fraunces-Italic[SOFT,WONK,opsz,wght].ttf: Copyright 2020 The Fraunces Project Authors (github.com/undercasetype/Fraunces)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```
