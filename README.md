# DevSecOps & SRE Dashboard

> Secure Delivery Dashboard — Platform Engineering Academic Project

![Version](https://img.shields.io/badge/version-0.1.0-blue)
![Status](https://img.shields.io/badge/status-in_development-orange)
![DevSecOps](https://img.shields.io/badge/DevSecOps-CI%2FCD-00897B)
![SRE](https://img.shields.io/badge/SRE-Reliability-1565C0)

## 1. Contexto acadêmico

- **Instituição:** Impacta
- **Curso:** MBA em Arquitetura de Soluções Digitais
- **Disciplina:** Platform Engineering - DevSecOps & SRE Practices
- **Professor:** Fabiano da Silva Carneiro
- **Aluno:** Alaor da Silva Crisóstomo Neto
- **Turma:** 2026 - MBA AS_12

## 2. Objetivo

Desenvolver uma aplicação web para demonstrar conceitos de
DevSecOps e Site Reliability Engineering (SRE), utilizando
um pipeline automatizado de integração e entrega contínua.

## 3. Requisitos acadêmicos

- [ ] Pipeline automatizado de build e deploy
- [ ] Pipeline com, no mínimo, três steps
- [x] Repositório Git dedicado ao projeto
- [ ] Aplicação com front-end funcional

## 4. Funcionalidades previstas

- Dashboard de confiabilidade
- Service Level Indicator (SLI)
- Service Level Objective (SLO)
- Error Budget
- Simulação de falhas
- Indicadores demonstrativos de segurança
- Visualização do fluxo CI/CD

## 5. Stack tecnológica

| Componente | Tecnologia |
|---|---|
| Desenvolvimento | GitHub Codespaces |
| Front-end | React |
| Linguagem | TypeScript |
| Build | Vite |
| Testes | Vitest |
| Segurança | npm audit |
| Versionamento | GitHub |
| CI/CD | GitHub Actions |
| Deploy | GitHub Pages |

## 6. Pipeline proposto

```mermaid
flowchart TD
    A[GitHub Repository] --> B[Checkout]
    B --> C[Build]
    C --> D[Automated Tests]
    D --> E[Security Scan]
    E --> F[Deploy]
    F --> G[Smoke Test]
    G --> H[GitHub Pages]
```

## 7. Roadmap

- [x] Aprovação do conceito
- [x] Criação do repositório
- [ ] Configuração do Codespaces
- [ ] Desenvolvimento da aplicação
- [ ] Implementação dos testes
- [ ] Implementação do pipeline
- [ ] Validação de segurança
- [ ] Deploy automatizado
- [ ] Documentação e evidências
- [ ] Release acadêmica v1.0.0

## 8. Premissas

- Projeto exclusivamente acadêmico.
- Desenvolvimento integralmente em nuvem.
- Nenhuma instalação de ferramentas no computador local.
- Indicadores simulados para fins educacionais.
- Ausência de dados e credenciais corporativas.

---

MBA Impacta | Platform Engineering | 2026
