# Projeto ChronosCT TKD

## Documento de Requisitos, Planejamento e Especificação Técnica

**Versão:** 1.0
**Tipo:** Aplicação desktop
**Plataforma-alvo:** Windows
**Funcionamento:** Offline
**Tecnologias previstas:** Python, HTML, CSS e JavaScript
**Empacotamento:** PyInstaller
**Interface desktop:** pywebview

---

# 1. Apresentação do projeto

O Projeto ChronosCT TKD é uma aplicação desktop desenvolvida para auxiliar árbitros e organizadores no controle da pontuação de combates de taekwondo.

A aplicação tem como principal objetivo proporcionar uma interface intuitiva, rápida e acessível para registrar golpes, controlar o tempo de combate, administrar pausas e acompanhar o resultado da luta.

O sistema será desenvolvido para funcionar integralmente offline, sem necessidade de conexão com a internet, e será distribuído como um executável para Windows.

Um dos diferenciais será a possibilidade de utilizar dois monitores simultaneamente: enquanto o operador controla a luta na tela principal, uma televisão ou monitor secundário poderá exibir exclusivamente o placar, facilitando o acompanhamento pelos atletas, técnicos e espectadores.

# 2. Objetivos

## 2.1. Objetivo geral

Desenvolver um sistema desktop de controle de pontuação para combates de taekwondo, oferecendo ferramentas para gerenciamento do tempo, registro de golpes, controle de penalidades e exibição do resultado em tempo real.

## 2.2. Objetivos específicos

- Disponibilizar uma interface simples para criação e configuração de lutas.
- Permitir a configuração personalizada do tempo e da quantidade de rounds.
- Registrar pontuações para os competidores azul e vermelho.
- Permitir o registro de golpes convencionais e giratórios.
- Disponibilizar comandos por mouse e teclado.
- Implementar controle de pausa e retomada do combate.
- Permitir o registro manual de faltas e penalidades.
- Disponibilizar funcionalidade para desfazer pontuações.
- Possibilitar a exibição do placar em uma segunda tela.
- Gerar um executável independente de instalações de Python no computador de destino.
- Garantir funcionamento offline.

# 3. Público-alvo

O sistema será direcionado principalmente a:

- Árbitros de competições de taekwondo.
- Organizadores de eventos esportivos.
- Academias e centros de treinamento.
- Professores e instrutores.
- Equipes responsáveis pelo controle de placares.

# 4. Escopo do projeto

## 4.1. Funcionalidades incluídas na primeira versão

1. Tela inicial.
2. Criação e configuração de luta.
3. Configuração de cronômetro.
4. Configuração da quantidade de rounds.
5. Placar para dois competidores.
6. Registro de pontuação por capacete e colete.
7. Registro de socos.
8. Registro de golpes giratórios.
9. Atalhos de teclado.
10. Pausar e retomar combate.
11. Registro manual de faltas e penalidades.
12. Desfazer última pontuação.
13. Reiniciar combate.
14. Exibição em tela cheia.
15. Identificação de monitor secundário.
16. Modo de exibição exclusivo do placar.
17. Funcionamento offline.
18. Empacotamento em executável.

## 4.2. Funcionalidades fora do escopo inicial

Não estão previstas inicialmente:

- Cadastro de atletas.
- Cadastro de academias.
- Gerenciamento de campeonatos.
- Inscrição de competidores.
- Banco de dados de atletas.
- Sincronização pela internet.
- Integração com sensores eletrônicos de coletes e capacetes.
- Comunicação com equipamentos oficiais de competição.
- Armazenamento permanente do histórico de lutas.

Essas funcionalidades poderão ser consideradas em versões futuras.

# 5. Requisitos funcionais

Os requisitos funcionais descrevem as ações que o sistema deverá executar.

| Código | Requisito             | Descrição                                                                      |
| ------ | --------------------- | ------------------------------------------------------------------------------ |
| RF01   | Tela inicial          | Apresentar a opção de criar uma luta.                                          |
| RF02   | Criar luta            | Abrir uma janela de configuração antes de iniciar o combate.                   |
| RF03   | Configurar tempo      | Permitir definir a duração do combate.                                         |
| RF04   | Tempo padrão          | Disponibilizar um tempo inicial predefinido e editável.                        |
| RF05   | Configurar rounds     | Permitir definir a quantidade de rounds.                                       |
| RF06   | Inicializar placar    | Iniciar a luta com pontuação zerada.                                           |
| RF07   | Pontuação de colete   | Registrar pontuação para golpe válido no tronco.                               |
| RF08   | Pontuação de capacete | Registrar pontuação para golpe válido na cabeça.                               |
| RF09   | Pontuação de soco     | Registrar automaticamente a pontuação de soco.                                 |
| RF10   | Modo giro             | Permitir selecionar um golpe giratório antes de registrar a região atingida.   |
| RF11   | Pontuação por giro    | Aplicar a pontuação correspondente à região atingida após a seleção do giro.   |
| RF12   | Atalhos de teclado    | Permitir registrar pontuações por comandos do teclado.                         |
| RF13   | Pausar luta           | Interromper imediatamente o cronômetro.                                        |
| RF14   | Retomar luta          | Continuar o cronômetro a partir do tempo restante.                             |
| RF15   | Registrar falta       | Permitir registrar manualmente uma falta.                                      |
| RF16   | Registrar penalidade  | Permitir registrar manualmente uma penalidade.                                 |
| RF17   | Histórico temporário  | Registrar os eventos ocorridos durante a luta em memória.                      |
| RF18   | Desfazer pontuação    | Permitir cancelar a última pontuação registrada.                               |
| RF19   | Reiniciar luta        | Reiniciar o combate mediante confirmação.                                      |
| RF20   | Tela cheia            | Permitir utilizar o placar em tela cheia.                                      |
| RF21   | Monitor secundário    | Identificar a presença de uma segunda tela conectada.                          |
| RF22   | Modo exibição         | Exibir exclusivamente o placar no monitor secundário.                          |
| RF23   | Sincronização visual  | Atualizar o placar secundário imediatamente após alterações na tela principal. |
| RF24   | Encerrar luta         | Finalizar a sessão de combate.                                                 |
| RF25   | Funcionamento offline | Permitir a utilização de todas as funcionalidades principais sem internet.     |

# 6. Requisitos não funcionais

| Código | Requisito               | Descrição                                                                         |
| ------ | ----------------------- | --------------------------------------------------------------------------------- |
| RNF01  | Desempenho              | As ações de pontuação devem atualizar a interface sem atrasos perceptíveis.       |
| RNF02  | Usabilidade             | A interface deverá ser intuitiva e exigir poucos comandos para registrar pontos.  |
| RNF03  | Compatibilidade         | O executável deverá funcionar em computadores Windows compatíveis.                |
| RNF04  | Portabilidade           | O usuário não deverá precisar instalar Python para executar a versão distribuída. |
| RNF05  | Disponibilidade offline | O sistema não poderá depender de serviços externos.                               |
| RNF06  | Confiabilidade          | O cronômetro deverá manter a contagem correta durante pausas e retomadas.         |
| RNF07  | Integridade             | Os comandos de pontuação deverão ser bloqueados quando a luta estiver pausada.    |
| RNF08  | Responsividade          | A interface deverá se adaptar às diferentes resoluções de tela.                   |
| RNF09  | Manutenibilidade        | A lógica de pontuação deverá ser separada da interface visual.                    |
| RNF10  | Consistência            | As duas telas deverão apresentar informações sincronizadas.                       |

# 7. Regras de negócio

## 7.1. Criação da luta

- A aplicação inicia na tela principal.
- O usuário seleciona a opção "Criar Luta".
- O sistema apresenta uma janela de configuração.
- O tempo deverá possuir um valor padrão, mas poderá ser alterado.
- A quantidade de rounds deverá ser configurável.
- Após confirmar a criação, o sistema inicializa o placar.
- Os dois competidores começam com pontuação zero.

## 7.2. Pontuação

A aplicação deverá apresentar dois competidores:

- Azul.
- Vermelho.

Cada competidor possuirá controles para:

- Golpe no tronco (colete).
- Golpe na cabeça (capacete).
- Golpe giratório.
- Soco.

Os valores de pontuação deverão seguir o regulamento adaptado definido para o projeto.

O sistema deverá permitir diferenciar golpes convencionais e giratórios.

**Regra do giro:**

1. O usuário seleciona o botão de giro.
2. O botão permanece visualmente selecionado.
3. O usuário seleciona o capacete ou o colete.
4. O sistema identifica a combinação.
5. A pontuação correspondente é registrada.
6. O modo giro é desativado após o registro.

O modo giro deverá funcionar independentemente para cada competidor.

## 7.3. Pontuação por teclado

Os comandos iniciais propostos são:

**Competidor azul**

| Atalho    | Ação              |
| --------- | ----------------- |
| 1         | Golpe no colete   |
| 2         | Golpe no capacete |
| 3         | Soco              |
| Shift + 1 | Giro no colete    |
| Shift + 2 | Giro na cabeça    |

**Competidor vermelho**

| Atalho    | Ação              |
| --------- | ----------------- |
| 7         | Golpe no colete   |
| 8         | Golpe no capacete |
| 9         | Soco              |
| Shift + 7 | Giro no colete    |
| Shift + 8 | Giro na cabeça    |

Os atalhos deverão ser personalizáveis futuramente, mantendo os comandos iniciais como configuração padrão.

## 7.4. Cronômetro

- O cronômetro deverá iniciar conforme o tempo configurado.
- O tempo deverá ser apresentado em formato de minutos e segundos.
- O usuário poderá pausar e retomar a contagem.
- O cronômetro não poderá continuar contando durante uma pausa.
- Ao atingir zero, o sistema deverá encerrar automaticamente a contagem.
- O sistema deverá respeitar a configuração de rounds.

O cronômetro deverá utilizar uma referência de tempo real, evitando depender exclusivamente da quantidade de atualizações visuais da interface.

## 7.5. Pausa

A aplicação deverá permitir pausar a luta em situações como:

- Falta.
- Interrupção solicitada pelo árbitro.
- Necessidade de atendimento.
- Problemas técnicos.
- Outras situações excepcionais.

Durante a pausa:

- O cronômetro ficará congelado.
- Os comandos de pontuação serão bloqueados.
- A interface apresentará claramente o estado de pausa.
- O usuário poderá retomar a luta por botão ou atalho.

## 7.6. Faltas e penalidades

O sistema permitirá registrar faltas manualmente.

O operador deverá:

1. Selecionar a opção de falta.
2. Identificar o competidor envolvido.
3. Selecionar ou informar o tipo de falta.
4. Confirmar o registro.

O sistema deverá armazenar o evento no histórico temporário.

A aplicação não aplicará automaticamente pontuações ou penalidades decorrentes da falta nesta primeira versão.

A decisão sobre a penalidade será responsabilidade do operador.

## 7.7. Desfazer pontuação

A aplicação deverá oferecer uma opção para desfazer a última pontuação registrada.

O sistema deverá:

- Identificar o último evento de pontuação.
- Remover seu efeito no placar.
- Atualizar a interface.
- Manter a consistência do histórico.

O desfazer deverá ser limitado à sessão atual da luta.

## 7.8. Reiniciar luta

A reinicialização deverá solicitar confirmação.

Após a confirmação:

- A pontuação será zerada.
- O cronômetro retornará ao tempo configurado.
- O round retornará ao inicial.
- O histórico temporário será limpo.
- Os estados de seleção de giro serão desativados.
- A luta retornará ao estado inicial.

# 8. Modo de exibição em monitor secundário

Esta será uma das funcionalidades diferenciais do projeto.

## 8.1. Objetivo

Permitir que o sistema seja operado em um computador conectado a uma televisão ou monitor adicional.

O operador utilizará a tela principal para controlar o combate, enquanto a segunda tela exibirá somente as informações necessárias para acompanhar a luta.

## 8.2. Funcionamento esperado

1. A aplicação identifica os monitores disponíveis.
2. O sistema verifica se existe uma tela secundária.
3. Quando disponível, permite abrir o modo de exibição nessa tela.
4. O placar aparece em tela cheia no monitor secundário.
5. As alterações feitas pelo operador são atualizadas automaticamente.
6. O operador continua controlando a luta pela tela principal.

## 8.3. Informações exibidas no monitor secundário

- Pontuação azul.
- Pontuação vermelha.
- Cronômetro.
- Identificação visual dos competidores.
- Round atual.
- Indicador de pausa.
- Indicador de encerramento da luta.

Não deverão aparecer nessa tela:

- Botões de pontuação.
- Controles administrativos.
- Configurações.
- Histórico interno.
- Atalhos de teclado.
- Ferramentas de operação.

## 8.4. Comportamento esperado

O modo de exibição deverá ser independente da interface de controle.

Se o operador registrar um ponto para o azul, por exemplo, o placar da televisão deverá refletir imediatamente a alteração.

Caso o monitor secundário seja desconectado, a aplicação deverá continuar funcionando normalmente na tela principal.

# 9. Fluxos de utilização

## 9.1. Fluxo principal

```mermaid
flowchart TD
    A([Iniciar aplicação]) --> B[Tela inicial]
    B --> C[Clicar em Criar Luta]
    C --> D[Configurar tempo e rounds]
    D --> E{Confirmar criação?}
    E -->|Não| B
    E -->|Sim| F[Inicializar placar]
    F --> G[Tela de combate]
    G --> H[Operar pontuação]
    H --> I{Luta encerrada?}
    I -->|Não| G
    I -->|Sim| J[Exibir resultado final]
    J --> K([Finalizar sessão])
```

## 9.2. Fluxo de pontuação

```mermaid
flowchart TD
    A[Selecionar ação] --> B{Tipo de golpe}
    B -->|Colete| C[Registrar golpe no tronco]
    B -->|Capacete| D[Registrar golpe na cabeça]
    B -->|Soco| E[Registrar soco]
    B -->|Giro| F[Ativar modo giro]
    F --> G[Selecionar região]
    G --> H[Identificar golpe giratório]
    C --> I[Consultar regra de pontuação]
    D --> I
    E --> I
    H --> I
    I --> J[Atualizar placar]
    J --> K[Atualizar histórico]
```

## 9.3. Fluxo de pausa

```mermaid
flowchart TD
    A[Luta em andamento] --> B[Solicitar pausa]
    B --> C[Interromper cronômetro]
    C --> D[Bloquear pontuação]
    D --> E[Exibir estado pausado]
    E --> F{Retomar?}
    F -->|Não| E
    F -->|Sim| G[Restaurar controles]
    G --> H[Continuar cronômetro]
    H --> A
```

## 9.4. Fluxo de monitor secundário

```mermaid
flowchart TD
    A[Iniciar aplicação] --> B[Identificar monitores]
    B --> C{Existe segunda tela?}
    C -->|Não| D[Operar somente na tela principal]
    C -->|Sim| E[Disponibilizar modo exibição]
    E --> F[Abrir placar na segunda tela]
    F --> G[Sincronizar informações]
    G --> H[Atualizar pontuação e tempo]
    H --> G
```

# 10. Prototipação das interfaces

## 10.1. Tela inicial

A tela inicial deverá ser simples, apresentando a identidade visual da aplicação e um botão principal para criar uma luta.

Elementos previstos:

- Identidade visual Projeto ChronosCT TKD.
- Botão "Criar Luta".
- Possibilidade de acessar configurações gerais futuramente.

## 10.2. Configuração da luta

Será apresentada uma janela pop-up com:

- Campo de tempo.
- Botões para aumentar ou diminuir a duração.
- Configuração da quantidade de rounds.
- Botão cancelar.
- Botão criar luta.

O tempo deverá ser preenchido automaticamente com o valor padrão.

## 10.3. Tela de pontuação

A tela principal será dividida em duas áreas:

**Área azul**

- Placar.
- Botão grande de capacete.
- Botão grande de colete.
- Botão menor de giro.
- Botão menor de soco.

**Área vermelha**

- Placar.
- Botão grande de capacete.
- Botão grande de colete.
- Botão menor de giro.
- Botão menor de soco.

Elementos compartilhados:

- Cronômetro centralizado.
- Controles de pausa.
- Reinicialização.
- Desfazer pontuação.
- Acesso ao modo de exibição.
- Identificação do round.

A interface deverá manter o padrão de cores azul e vermelho, com fundo escuro e elementos visuais minimalistas.

## 10.4. Tela de exibição

Será uma interface simplificada, sem controles, destinada à televisão ou monitor secundário.

Deverá privilegiar a legibilidade a distância, com números grandes, cronômetro destacado e identificação clara dos competidores.

# 11. Arquitetura da aplicação

## 11.1. Tecnologias

| Tecnologia  | Responsabilidade                        |
| ----------- | --------------------------------------- |
| Python      | Lógica principal da aplicação           |
| HTML5       | Estrutura das interfaces                |
| CSS3        | Estilização e responsividade            |
| JavaScript  | Interatividade e atualização visual     |
| pywebview   | Integração entre Python e interface web |
| PyInstaller | Geração do executável Windows           |

## 11.2. Organização arquitetural

A aplicação deverá separar três responsabilidades principais:

**Frontend**

Responsável pela interface visual, botões, atalhos, animações e apresentação das informações.

**Backend**

Responsável pelas regras de pontuação, cronômetro, rounds, pausas, faltas e histórico.

**Integração**

Responsável pela comunicação entre JavaScript e Python, bem como pelo gerenciamento das janelas e dos monitores.

## 11.3. Estrutura inicial de diretórios

```text
TaekwondoScore/
│
├── main.py
│
├── backend/
│   ├── __init__.py
│   ├── luta.py
│   ├── pontuacao.py
│   ├── cronometro.py
│   ├── penalidades.py
│   ├── historico.py
│   └── monitores.py
│
├── frontend/
│   ├── index.html
│   ├── placar.html
│   ├── exibicao.html
│   │
│   ├── css/
│   │   ├── style.css
│   │   ├── placar.css
│   │   └── exibicao.css
│   │
│   ├── js/
│   │   ├── app.js
│   │   ├── placar.js
│   │   ├── teclado.js
│   │   └── exibicao.js
│   │
│   └── assets/
│       ├── imagens/
│       └── icones/
│
├── tests/
│   ├── test_pontuacao.py
│   ├── test_cronometro.py
│   ├── test_penalidades.py
│   └── test_luta.py
│
├── requirements.txt
└── README.md
```

A estrutura poderá ser ajustada durante o desenvolvimento, desde que as responsabilidades permaneçam organizadas.

# 12. Armazenamento e gerenciamento dos dados

A primeira versão utilizará armazenamento temporário em memória.

Durante a luta, o sistema deverá manter:

- Pontuação dos competidores.
- Tempo restante.
- Round atual.
- Estado da luta.
- Histórico de pontuações.
- Histórico de faltas e penalidades.
- Estado de seleção do modo giro.

Ao encerrar a sessão, os dados temporários serão descartados.

Não será necessário instalar ou configurar um banco de dados na primeira versão.

# 13. Testes e validação

A aplicação deverá passar por testes funcionais antes da distribuição.

## 13.1. Testes de pontuação

- Registrar pontuação azul.
- Registrar pontuação vermelha.
- Registrar golpe no tronco.
- Registrar golpe na cabeça.
- Registrar soco.
- Registrar golpe giratório.
- Verificar os valores atribuídos.
- Verificar o funcionamento dos atalhos.

## 13.2. Testes de cronômetro

- Iniciar luta.
- Pausar luta.
- Retomar luta.
- Reiniciar cronômetro.
- Verificar encerramento ao atingir zero.
- Verificar mudança de round.
- Verificar manutenção do tempo durante a pausa.

## 13.3. Testes de penalidade

- Registrar falta azul.
- Registrar falta vermelha.
- Registrar penalidade.
- Verificar histórico.
- Verificar que não ocorre aplicação automática de pontos.

## 13.4. Testes de interface

- Verificar botões.
- Verificar responsividade.
- Verificar tela cheia.
- Verificar atalhos.
- Verificar bloqueio de pontuação durante pausa.

## 13.5. Testes de monitor secundário

- Iniciar sem segunda tela.
- Iniciar com segunda tela conectada.
- Abrir modo de exibição.
- Verificar sincronização do placar.
- Verificar atualização do cronômetro.
- Desconectar o monitor secundário durante a luta.
- Verificar continuidade da operação principal.

## 13.6. Testes do executável

- Executar em computador sem Python instalado.
- Verificar funcionamento offline.
- Verificar carregamento dos arquivos visuais.
- Verificar abertura das janelas.
- Verificar funcionamento dos atalhos.

# 14. Distribuição

A aplicação será distribuída por meio de um executável para Windows.

A ferramenta prevista para empacotamento é o PyInstaller.

O pacote final deverá conter todos os arquivos necessários para executar a aplicação, incluindo interfaces, imagens, bibliotecas e recursos utilizados.

O usuário final não deverá precisar configurar ambiente Python, instalar dependências manualmente ou possuir acesso à internet.

# 15. Plano de desenvolvimento

O desenvolvimento será organizado em etapas incrementais.

| Etapa | Atividade         | Resultado esperado            |
| ----- | ----------------- | ----------------------------- |
| 1     | Estrutura inicial | Projeto Python configurado    |
| 2     | Interface inicial | Tela de criação da luta       |
| 3     | Configuração      | Formulário de tempo e rounds  |
| 4     | Placar            | Interface azul e vermelha     |
| 5     | Pontuação         | Botões e regras implementados |
| 6     | Teclado           | Atalhos e personalização      |
| 7     | Cronômetro        | Controle de tempo e rounds    |
| 8     | Pausas            | Pausa, retomada e faltas      |
| 9     | Histórico         | Registro e desfazer           |
| 10    | Segundo monitor   | Modo de exibição              |
| 11    | Testes            | Validação funcional           |
| 12    | Empacotamento     | Executável Windows            |

# 16. Critérios de aceitação

O projeto será considerado funcionalmente concluído quando:

1. A aplicação abrir corretamente no Windows.
2. O usuário conseguir criar uma luta.
3. O tempo e os rounds puderem ser configurados.
4. O placar iniciar zerado.
5. Os botões de pontuação funcionarem corretamente.
6. Os golpes giratórios forem identificados corretamente.
7. Os atalhos de teclado registrarem os pontos correspondentes.
8. O cronômetro funcionar corretamente.
9. A pausa bloquear a pontuação e interromper o tempo.
10. As faltas puderem ser registradas manualmente.
11. O usuário conseguir desfazer uma pontuação.
12. O usuário conseguir reiniciar e encerrar uma luta.
13. O monitor secundário exibir exclusivamente o placar.
14. As informações forem sincronizadas entre as duas telas.
15. A aplicação funcionar sem internet.
16. O executável funcionar sem instalação prévia do Python.

# 17. Decisões pendentes

Os pontos abaixo precisam ser definidos antes ou durante a implementação.

| Código | Decisão                                               | Situação |
| ------ | ----------------------------------------------------- | -------- |
| DP01   | Valor padrão do cronômetro                            | Pendente |
| DP02   | Valores de pontuação de cada golpe                    | Pendente |
| DP03   | Regulamento adaptado de referência                    | Pendente |
| DP04   | Quantidade padrão de rounds                           | Pendente |
| DP05   | Intervalo entre rounds                                | Pendente |
| DP06   | Existência de intervalo automático                    | Pendente |
| DP07   | Tipos de faltas disponíveis                           | Pendente |
| DP08   | Comportamento do cronômetro durante intervalos        | Pendente |
| DP09   | Confirmação antes de encerrar a luta                  | Pendente |
| DP10   | Identificação automática ou seleção manual do monitor | Pendente |
| DP11   | Comportamento do placar após desconexão do monitor    | Pendente |
| DP12   | Possibilidade de configurar nomes dos competidores    | Pendente |
| DP13   | Atalhos definitivos do competidor vermelho            | Pendente |
| DP14   | Comportamento do sistema quando o tempo chega a zero  | Pendente |

# 18. Considerações finais

O Projeto ChronosCT TKD será desenvolvido com foco em simplicidade, velocidade de operação e confiabilidade.

A proposta é oferecer uma ferramenta acessível para controle de combates, sem depender de infraestrutura externa ou conexão com a internet.

A separação entre interface, lógica de negócio e integração permitirá futuras melhorias sem comprometer a estrutura principal.

A primeira versão priorizará as funcionalidades essenciais para o controle de uma luta, mantendo a possibilidade de expansão para recursos mais avançados em versões posteriores.

**Projeto ChronosCT TKD — Controle simples, rápido e eficiente do combate.**
# projeto_chronosct_tkd
