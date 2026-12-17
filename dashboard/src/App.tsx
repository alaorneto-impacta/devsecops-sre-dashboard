import { useState } from 'react'
import { availability, budgetRemaining } from './metrics'
import './App.css'

const scenarios = [
  { name: 'Operação saudável', success: 9995, total: 10000 },
  { name: 'Operação degradada', success: 9985, total: 10000 },
  { name: 'Incidente crítico', success: 9900, total: 10000 },
]

const pipeline = [
  { name: 'Source', detail: 'GitHub Repository' },
  { name: 'Install', detail: 'npm ci' },
  { name: 'Quality', detail: 'ESLint' },
  { name: 'Build', detail: 'TypeScript + Vite' },
  { name: 'Deploy', detail: 'GitHub Pages' },
]

function App() {
  const [selected, setSelected] = useState(0)
  const scenario = scenarios[selected]
  const slo = 99.9
  const sli = availability(scenario.success, scenario.total)
  const budget = budgetRemaining(
    scenario.success,
    scenario.total,
    slo,
  )
  const healthy = sli >= slo

  return (
    <main className="dashboard">
      <header className="hero">
        <span className="eyebrow">
          PLATFORM ENGINEERING | DEVSECOPS & SRE
        </span>
        <h1>Secure Delivery Dashboard</h1>
        <p>
          Continuous Delivery, Quality and Reliability
        </p>
        <span className="simulation">
          Ambiente demonstrativo — dados simulados
        </span>
      </header>

      <section className="scenario-panel">
        <h2>Cenário operacional</h2>
        <div className="scenario-buttons">
          {scenarios.map((item, index) => (
            <button
              key={item.name}
              className={selected === index ? 'active' : ''}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </section>

      <section className="metrics-grid">
        <article className="metric-card">
          <span>Disponibilidade — SLI</span>
          <strong>{sli.toFixed(2)}%</strong>
          <small>Requisições bem-sucedidas</small>
        </article>

        <article className="metric-card">
          <span>Objetivo — SLO</span>
          <strong>{slo.toFixed(2)}%</strong>
          <small>Meta de confiabilidade</small>
        </article>

        <article className="metric-card">
          <span>Error Budget restante</span>
          <strong className={budget >= 0 ? 'healthy' : 'critical'}>
            {budget.toFixed(1)}%
          </strong>
          <small>Margem de erro disponível</small>
        </article>

        <article className="metric-card">
          <span>Status do serviço</span>
          <strong className={healthy ? 'healthy' : 'critical'}>
            {healthy ? 'Dentro do SLO' : 'Fora do SLO'}
          </strong>
          <small>{scenario.name}</small>
        </article>
      </section>

      <section className="pipeline-panel">
        <h2>Delivery Pipeline</h2>
        <p>Fluxo de entrega implementado no GitHub Actions</p>
        <div className="pipeline-grid">
          {pipeline.map((stage, index) => (
            <article className="pipeline-stage" key={stage.name}>
              <span>ETAPA 0{index + 1}</span>
              <h3>{stage.name}</h3>
              <small>{stage.detail}</small>
            </article>
          ))}
        </div>
      </section>

      <footer>
        MBA Impacta — Platform Engineering, DevSecOps & SRE
        <br />
        Alaor da Silva Crisóstomo Neto
      </footer>
    </main>
  )
}

export default App
