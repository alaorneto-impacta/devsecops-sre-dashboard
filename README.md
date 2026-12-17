# Secure Delivery Dashboard

[![Continuous Integration](https://github.com/alaorneto-impacta/devsecops-sre-dashboard/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/alaorneto-impacta/devsecops-sre-dashboard/actions/workflows/ci.yml)

**Continuous Delivery, Quality and Reliability**

Projeto acadêmico desenvolvido para a disciplina
Platform Engineering - DevSecOps & SRE Practices.

## 1. Identificação acadêmica

| Item | Informação |
|---|---|
| Instituição | Impacta |
| Curso | MBA em Arquitetura de Soluções Digitais |
| Disciplina | Platform Engineering - DevSecOps & SRE Practices |
| Professor | Fabiano da Silva Carneiro |
| Autor | Alaor da Silva Crisóstomo Neto |
| Ano | 2026 |

## 2. Aplicação publicada

**[Acessar o Secure Delivery Dashboard](https://alaorneto-impacta.github.io/devsecops-sre-dashboard/)**

A aplicação está publicada no GitHub Pages por meio
de um pipeline automatizado no GitHub Actions.

## 3. Objetivo

Demonstrar a aplicação prática dos conceitos de
Platform Engineering, DevSecOps e Site Reliability
Engineering (SRE), utilizando uma aplicação web
integrada a um processo automatizado de entrega.

O projeto combina desenvolvimento front-end,
versionamento, integração contínua, qualidade de
código, build, deploy e indicadores demonstrativos
de confiabilidade.

## 4. Requisitos acadêmicos

- [x] Pipeline automatizado de build e deploy.
- [x] Pipeline com, no mínimo, três steps.
- [x] Repositório Git dedicado ao projeto.
- [x] Aplicação com front-end funcional.

## 5. Funcionalidades implementadas

- Dashboard responsivo em React e TypeScript.
- Indicador de disponibilidade (SLI).
- Objetivo de confiabilidade (SLO).
- Cálculo de Error Budget restante.
- Identificação do status do serviço.
- Simulação de três cenários operacionais.
- Representação visual do pipeline CI/CD.
- Identificação explícita dos dados simulados.

## 6. Arquitetura da solução

```mermaid
flowchart LR
    A[GitHub Codespaces] --> B[GitHub Repository]
    B --> C[GitHub Actions]
    C --> D[Build Artifact]
    D --> E[GitHub Pages]
    E --> F[Web Browser]
```

A solução utiliza uma arquitetura front-end
estática, sem dependência de backend, banco de
dados ou serviços corporativos.

## 7. Stack tecnológica

| Componente | Tecnologia |
|---|---|
| Desenvolvimento | GitHub Codespaces |
| Front-end | React |
| Linguagem | TypeScript |
| Estilização | CSS |
| Runtime | Node.js 24 |
| Dependências | npm |
| Qualidade de código | ESLint |
| Build | TypeScript e Vite |
| Versionamento | Git e GitHub |
| CI/CD | GitHub Actions |
| Hospedagem | GitHub Pages |

## 8. Pipeline CI/CD

O pipeline está definido em:

`.github/workflows/ci.yml`

### Fluxo de entrega

```mermaid
flowchart TD
    A[Source - GitHub Repository]
    B[Install - npm ci]
    C[Quality - ESLint]
    D[Build - TypeScript e Vite]
    E[Pages Artifact]
    F[Deploy - GitHub Pages]

    A --> B --> C --> D
    D --> E --> F
```

### Etapas principais

| Etapa | Responsabilidade |
|---|---|
| Source | Obtenção do código versionado |
| Install | Instalação reproduzível das dependências |
| Quality | Análise estática com ESLint |
| Build | Compilação e geração da aplicação |
| Deploy | Publicação automatizada no GitHub Pages |

### Gatilhos

- Pull Request direcionado à branch main.
- Push na branch main.
- Execução manual via workflow_dispatch.

O deploy é condicionado à branch main e à
conclusão bem-sucedida do job de qualidade e build.

### Evidência de execução

[GitHub Actions - Execução 9](https://github.com/alaorneto-impacta/devsecops-sre-dashboard/actions/runs/49952252593)

A execução após o merge do Pull Request 5
concluiu com sucesso os jobs de qualidade,
build e deploy.

## 9. Conceitos de SRE

### Service Level Indicator (SLI)

Percentual de requisições bem-sucedidas em
relação ao total de requisições.

SLI = (requisições bem-sucedidas / total) x 100

### Service Level Objective (SLO)

Objetivo de confiabilidade definido para o serviço.

Neste projeto, o SLO demonstrativo é de 99,90%.

### Error Budget

Margem de falhas permitida pelo SLO.

O percentual restante é calculado pela fórmula:

Error Budget restante (%) =
[1 - (100 - SLI) / (100 - SLO)] x 100

Valores negativos representam consumo superior
ao orçamento de erros permitido.

## 10. Cenários operacionais

| Cenário | SLI | SLO | Error Budget restante | Status |
|---|---:|---:|---:|---|
| Operação saudável | 99,95% | 99,90% | 50% | Dentro do SLO |
| Operação degradada | 99,85% | 99,90% | -50% | Fora do SLO |
| Incidente crítico | 99,00% | 99,90% | -900% | Fora do SLO |

Os indicadores são recalculados conforme o
cenário selecionado pelo usuário.

Todos os dados são simulados para fins acadêmicos.

## 11. Estrutura do repositório

```text
devsecops-sre-dashboard/
├── .github/
│   └── workflows/
│       └── ci.yml
├── dashboard/
│   ├── public/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   ├── main.tsx
│   │   └── metrics.ts
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.ts
└── README.md
```

## 12. Execução no GitHub Codespaces

Abra o repositório no GitHub Codespaces e execute:

```bash
npm --prefix dashboard ci
npm --prefix dashboard run dev -- --host 0.0.0.0
```

### Validação de qualidade

```bash
npm --prefix dashboard run lint
```

### Build de produção

```bash
npm --prefix dashboard run build
```

### Preview do build

```bash
npm --prefix dashboard run preview -- --host 0.0.0.0
```

Acesse a porta disponibilizada pelo Codespaces,
utilizando o caminho /devsecops-sre-dashboard/.

## 13. Validações realizadas

- [x] Análise estática com ESLint.
- [x] Build de produção.
- [x] Validação funcional dos três cenários.
- [x] Validação visual em desktop.
- [x] Validação responsiva em dispositivos emulados.
- [x] Integração contínua em Pull Requests.
- [x] Deploy automatizado após merge.
- [x] Validação funcional da aplicação publicada.

## 14. Governança de desenvolvimento

O desenvolvimento adotou:

- Branches dedicadas por funcionalidade.
- Commits com mensagens padronizadas.
- Pull Requests para integração.
- Validação automatizada antes dos merges.
- Sincronização e limpeza das branches concluídas.
- Registro documental das evidências.

## 15. Limitações e evoluções futuras

O projeto possui finalidade exclusivamente
acadêmica e demonstrativa.

- Os indicadores não representam telemetria real.
- O dashboard não consulta sistemas de monitoramento.
- A representação do pipeline não é um monitor
  em tempo real do GitHub Actions.
- ESLint não substitui testes automatizados
  nem ferramentas de análise de segurança.
- Testes unitários, security scans e smoke tests
  automatizados são possibilidades de evolução.
- O pipeline apresenta avisos não bloqueantes
  de depreciação do Node.js 20 em actions do Pages.

## 16. Premissas

- Desenvolvimento integralmente em nuvem.
- Utilização do navegador e GitHub Codespaces.
- Nenhuma instalação de ferramentas locais.
- Ausência de dados e credenciais corporativas.
- Indicadores simulados para fins educacionais.

## 17. Links do projeto

- [Repositório GitHub](https://github.com/alaorneto-impacta/devsecops-sre-dashboard)
- [Aplicação publicada](https://alaorneto-impacta.github.io/devsecops-sre-dashboard/)
- [Pipeline CI/CD](https://github.com/alaorneto-impacta/devsecops-sre-dashboard/actions)
- [Pull Requests](https://github.com/alaorneto-impacta/devsecops-sre-dashboard/pulls?q=is%3Apr)

---

**Alaor da Silva Crisóstomo Neto**

MBA Impacta | Platform Engineering | DevSecOps & SRE | 2026
