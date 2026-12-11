---
name: gerador-testes-automatizados
description: Analisa a estrutura do projeto, identifica o framework de testes existente e cria testes automatizados completos (unitários ou de integração) seguindo os padrões do repositório.
---

# Gerador de Testes Automatizados

## Quando usar esta skill
- Quando o usuário pedir para criar testes unitários, de integração ou E2E para um arquivo, função, componente ou módulo.
- Quando o usuário pedir para analisar a cobertura de testes do projeto ou sugerir cenários de teste.
- **Não usar** quando o usuário pedir apenas revisão de código sem geração de testes, ou refatoração de código de produção sem alteração na suíte de testes.

## Fluxo de Execução

### 1. Diagnóstico do Projeto (Obrigatório antes de escrever código)
Antes de gerar qualquer arquivo de teste, inspecione o projeto para identificar:
1. **Linguagem e Stack:** Verifique arquivos de configuração (`package.json`, `pyproject.toml`, `pom.xml`, `go.mod`, `Cargo.toml`, etc.).
2. **Framework de Testes e Mocks:** Identifique o runner e bibliotecas já instalados (ex.: Jest, Vitest, Pytest, JUnit, Testing Library, Cypress, Playwright).
   - *Regra:* Nunca introduza uma biblioteca nova se o projeto já tiver uma configurada. Se não houver nenhuma, pergunte antes de instalar ou sugira a mais padrão para a stack.
3. **Convenção de Arquivos e Pastas:** Observe onde os testes ficam (`__tests__/`, `tests/`, ou ao lado do arquivo original como `*.test.ts` / `*.spec.js` / `test_*.py`) e siga exatamente o mesmo padrão.
4. **Estilo Existente:** Leia 1 ou 2 arquivos de teste existentes no repositório para replicar padrões de `describe/it`, helpers, fixtures, mocks e asserções.

### 2. Planejamento dos Cenários de Teste
Para cada unidade analisada, cubra no mínimo:
- **Caminho feliz (Happy Path):** Entradas válidas e retorno esperado.
- **Casos de borda (Edge Cases):** Valores nulos, vazios, limites numéricos, arrays vazios, strings inesperadas.
- **Tratamento de erros:** Exceções lançadas, rejeições de Promises, respostas HTTP de erro (4xx/5xx) ou falhas de dependências externas.
- **Isolamento:** Faça mock/stub de chamadas de rede, banco de dados, sistema de arquivos e relógio/datas sempre que forem testes unitários.

### 3. Regras de Implementação
- Escreva testes determinísticos (não dependa de ordem de execução, estado global mutável ou rede externa).
- Use nomes descritivos nos blocos de teste indicando **o que** está sendo testado, **em qual condição** e **qual o resultado esperado**.
- Siga o padrão **AAA (Arrange, Act, Assert)** de forma clara.
- Não altere o código de produção para fazê-lo passar nos testes, a menos que identifique um bug real — nesse caso, reporte o bug ao usuário antes de modificar o código-fonte.

### 4. Validação Final
1. Execute o comando de teste do projeto para confirmar que os novos testes passam e não quebraram a suíte existente.
2. Apresente ao usuário um resumo objetivo contendo:
   - Arquivos de teste criados/atualizados;
   - Cenários cobertos;
   - Eventuais bugs ou pontos de melhoria identificados no código testado.