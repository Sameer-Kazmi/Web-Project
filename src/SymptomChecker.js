import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const theme = {
  blue: '#0b5ed7',
  blueDark: '#0b2a6f',
  white: '#ffffff',
  borderBlue: '#cfe3ff',
  bgSoft: '#f7fbff',
  text: '#0f172a',
}

const cardStyle = { border: `1px solid ${theme.borderBlue}`, backgroundColor: theme.bgSoft, borderRadius: '12px', padding: '12px', margin: '12px 0px', textAlign: 'left' }
const innerCardStyle = { border: `1px solid ${theme.borderBlue}`, backgroundColor: theme.white, borderRadius: '12px', padding: '12px', margin: '12px 0px', textAlign: 'left' }
const titleStyle = { textAlign: 'left', fontSize: '24px', margin: '8px 0px 12px 0px', color: theme.blueDark }
const h2Style = { fontSize: '20px', margin: '0px 0px 10px 0px', textAlign: 'left', color: theme.blueDark }
const pStyle = { margin: '8px 0px', textAlign: 'left', color: theme.text, fontSize: '16px' }

const btnPrimary = { backgroundColor: theme.blue, color: theme.white, border: `1px solid ${theme.blue}`, borderRadius: '10px', padding: '8px 12px', margin: '6px 10px 6px 0px', fontSize: '16px', width: '160px' }
const btnSecondary = { backgroundColor: theme.white, color: theme.blue, border: `1px solid ${theme.blue}`, borderRadius: '10px', padding: '8px 12px', margin: '6px 0px', fontSize: '16px', width: '160px' }
const topRightStyle = { textAlign: 'right' }
const btnDashboard = { backgroundColor: theme.white, color: theme.blue, border: `1px solid ${theme.blue}`, borderRadius: '10px', padding: '8px 12px', margin: '6px 0px 10px 0px', fontSize: '16px', width: '200px' }

const errorBox = { color: '#b91c1c', fontSize: '14px', textAlign: 'left', margin: '10px 0px 0px 0px', backgroundColor: '#fff5f5', border: '1px solid #fecaca', borderRadius: '10px', padding: '8px' }
const successBox = { color: theme.blue, fontSize: '14px', textAlign: 'left', margin: '10px 0px 0px 0px', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '8px' }

const symptoms = [
  'Fever',
  'Cough',
  'Sore throat',
  'Headache',
  'Fatigue',
  'Shortness of breath',
  'Nausea',
  'Body aches',
  'Loss of appetite',
  'Chest pain',
]

// Each disease has weights across the 10 symptoms, summing to 100.
const diseases = [
  { name: 'Common Cold', weights: [10, 25, 20, 10, 15, 5, 5, 5, 5, 0] },
  { name: 'Flu (Influenza)', weights: [20, 15, 10, 10, 15, 5, 10, 10, 5, 0] },
  { name: 'Migraine', weights: [0, 0, 0, 45, 20, 0, 10, 15, 10, 0] },
  { name: 'Gastritis', weights: [5, 0, 0, 10, 10, 0, 35, 10, 30, 0] },
  { name: 'Asthma Exacerbation', weights: [0, 10, 0, 5, 10, 45, 0, 5, 0, 25] },
]

function scoreDisease(disease, selectedIndexes) {
  let total = 0
  for (const idx of selectedIndexes) total += disease.weights[idx] || 0
  return total
}

export default function SymptomChecker() {
  const [selected, setSelected] = useState({})
  const [result, setResult] = useState(null)

  function toggle(index) {
    setSelected((prev) => ({ ...prev, [index]: !prev[index] }))
  }

  function check() {
    const selectedIndexes = Object.keys(selected)
      .filter((k) => selected[k])
      .map((k) => Number(k))

    let best = { name: '', score: 0 }
    for (const d of diseases) {
      const score = scoreDisease(d, selectedIndexes)
      if (score > best.score) best = { name: d.name, score }
    }

    if (best.score === 0) {
      setResult({ message: 'Please select one or more symptoms to get a prediction.', type: 'error' })
      return
    }

    setResult({ message: `Most likely: ${best.name} (score ${best.score}/100)`, type: 'success' })
  }

  function clearAll() {
    setSelected({})
    setResult(null)
  }

  return (
    <div style={cardStyle}>
      <div style={topRightStyle}>
        <Link to="/dashboard">
          <button type="button" style={btnDashboard}>
            Go to Dashboard
          </button>
        </Link>
      </div>
      <div style={titleStyle}>Symptom Checker</div>
      <p style={pStyle}>Select symptoms and click “Check”.</p>

      <div style={innerCardStyle}>
        <div style={h2Style}>Symptoms (10)</div>
        <div style={{ textAlign: 'left' }}>
          {symptoms.map((s, idx) => (
            <div key={s} style={{ margin: '6px 0px' }}>
              <label>
                <input type="checkbox" checked={Boolean(selected[idx])} onChange={() => toggle(idx)} /> {s}
              </label>
            </div>
          ))}
        </div>
      </div>

      <button style={btnPrimary} type="button" onClick={check}>
        Check
      </button>
      <button style={btnSecondary} type="button" onClick={clearAll}>
        Clear
      </button>

      {result ? <div style={result.type === 'success' ? successBox : errorBox}>{result.message}</div> : null}

      <div style={innerCardStyle}>
        <div style={h2Style}>How scoring works</div>
        <p style={pStyle}>
          Each disease assigns a weight to every symptom. For your selected symptoms, we sum the weights and show the
          disease with the highest total (out of 100).
        </p>
      </div>
    </div>
  )
}

