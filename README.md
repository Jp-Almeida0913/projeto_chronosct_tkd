# Projeto ChronosCT TKD
## Documentação inicial do projeto

**Versão:** 1.0
**Tipo:** Projeto estudantil  
**Plataforma:** Windows  
**Funcionamento:** Offline  
**Tecnologias:** Python, HTML, CSS e JavaScript

---

# 1. Apresentação

O ChronosCT TKD é um projeto estudantil que tem como objetivo desenvolver uma aplicação simples para auxiliar no controle de tempo e pontuação de combates de taekwondo.

A proposta surgiu da ideia de facilitar o trabalho de quem acompanha e registra a pontuação durante eventos esportivos fechados, oferecendo uma interface visual simples e de fácil utilização.

O projeto não possui finalidade comercial ou intenção de lucro. Seu desenvolvimento tem caráter educacional e experimental, permitindo aplicar conhecimentos de programação, desenvolvimento de interfaces e integração entre tecnologias.

# 2. Objetivo

Desenvolver uma aplicação desktop que permita configurar o tempo de uma luta e controlar a pontuação de dois competidores, identificados pelas cores azul e vermelho.

A aplicação deverá funcionar offline e ser disponibilizada em formato executável para Windows.

# 3. Escopo inicial

O desenvolvimento será dividido em etapas, priorizando as funcionalidades essenciais para que exista uma versão funcional dentro do prazo estabelecido.

## 3.1. Primeira versão — Prioridade

A primeira entrega deverá contemplar:

- Tela inicial com botão "Criar Luta".
- Janela para configuração personalizada do tempo.
- Valor padrão de tempo, permitindo alterações.
- Tela de pontuação dividida entre azul e vermelho.
- Botões de capacete e colete para registrar pontos.
- Botão de soco para pontuação automática.
- Botão de giro, permitindo selecionar a região atingida.
- Cronômetro com opções de iniciar, pausar e reiniciar.
- Atualização imediata do placar.
- Interface simples e intuitiva.

## 3.2. Melhorias futuras — Se houver tempo disponível

Após a conclusão da primeira versão, poderão ser implementadas:

- Atalhos de teclado para registrar pontuações.
- Personalização dos atalhos.
- Registro de faltas e penalidades.
- Histórico de pontuações.
- Opção de desfazer uma pontuação.
- Configuração de rounds.
- Modo de exibição em monitor secundário ou televisão.

A implementação dessas melhorias dependerá do tempo disponível e da estabilidade das funcionalidades principais.

# 4. Funcionamento da aplicação

## 4.1. Tela inicial

Ao abrir o programa, o usuário encontrará uma tela simples com a opção de criar uma nova luta.

## 4.2. Criação da luta

Ao selecionar "Criar Luta", será aberta uma pequena janela de configuração.

O usuário poderá definir a duração do combate, utilizando um valor padrão previamente preenchido ou informando outro tempo.

Após confirmar, a aplicação direcionará o usuário para a tela de pontuação.

## 4.3. Tela de pontuação

A interface será dividida em dois lados:

- Azul: competidor azul.
- Vermelho: competidor vermelho.

Cada lado contará com os mesmos controles de pontuação:

| Botão | Função |
|---|---|
| Colete | Registrar golpe no tronco |
| Capacete | Registrar golpe na cabeça |
| Giro | Ativar seleção de golpe giratório |
| Soco | Registrar pontuação de soco |

Os botões de capacete e colete serão os principais elementos interativos, com dimensões maiores para facilitar a utilização durante o combate.

Os botões de soco e giro serão menores e posicionados nas laterais, seguindo a proposta visual inicial.

## 4.4. Cronômetro

O cronômetro ficará centralizado na parte superior da tela.

Deverá permitir:

- Iniciar a contagem.
- Pausar o combate.
- Retomar a contagem.
- Reiniciar o tempo.

Durante a pausa, os comandos de pontuação deverão ser bloqueados.

# 5. Regras de pontuação

O sistema utilizará regras de pontuação adaptadas para a finalidade do projeto.

Os valores de cada golpe serão definidos antes da implementação da lógica de pontuação.

O funcionamento dos golpes giratórios será diferente dos convencionais:

1. O usuário seleciona o botão de giro.
2. O botão indica visualmente que está selecionado.
3. O usuário seleciona o capacete ou o colete.
4. O sistema registra a pontuação correspondente.
5. O modo giro é desativado.

Os valores e as regras definitivas deverão ser configurados de acordo com a proposta de utilização do sistema.

# 6. Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| Python | Lógica e funcionamento da aplicação |
| HTML | Estrutura das telas |
| CSS | Aparência e organização visual |
| JavaScript | Interações e atualização do placar |
| pywebview | Exibição da interface em janela desktop |
| PyInstaller | Geração do executável para Windows |

A escolha dessas tecnologias permite separar a interface visual da lógica de funcionamento, facilitando o desenvolvimento e a manutenção do código.

# 7. Funcionamento offline e distribuição

A aplicação deverá funcionar sem necessidade de conexão com a internet.

O objetivo é gerar um executável para Windows, permitindo que o programa seja utilizado em outros computadores sem a necessidade de instalar Python ou configurar o ambiente de desenvolvimento.

# 8. Possibilidade de utilização em segunda tela

Como melhoria futura, pretende-se implementar um modo de exibição para televisões ou monitores secundários.

Nesse modo, o operador continuará utilizando a tela principal para controlar a luta, enquanto a segunda tela apresentará somente o placar, o cronômetro e a identificação dos competidores.

Essa funcionalidade não faz parte da primeira entrega e será considerada caso as funcionalidades principais estejam concluídas.

# 9. Organização do desenvolvimento

O desenvolvimento será realizado em etapas:

| Etapa | Atividade |
|---|---|
| 1 | Preparação do ambiente e estrutura do projeto |
| 2 | Criação da tela inicial e formulário de luta |
| 3 | Desenvolvimento da interface do placar |
| 4 | Implementação dos botões e regras de pontuação |
| 5 | Implementação do cronômetro |
| 6 | Testes e correções |
| 7 | Geração do executável |

Após a conclusão dessas etapas, poderão ser adicionadas as melhorias previstas para versões futuras.

# 10. Considerações finais

O ChronosCT TKD é uma iniciativa estudantil voltada à aplicação prática de conhecimentos de desenvolvimento de software em uma situação real de utilização esportiva.

A prioridade será construir uma aplicação funcional, simples e confiável, atendendo às necessidades básicas de controle de tempo e pontuação de uma luta.

O projeto será desenvolvido de forma incremental, permitindo que novas funcionalidades sejam adicionadas conforme o progresso e o tempo disponível.

**ChronosCT TKD — Tecnologia e programação aplicadas ao esporte.**
