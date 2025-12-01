import React, { useState } from 'react'
import { saveAs } from 'file-saver'

function leftover(value){
  const n = parseFloat(String(value).replace(',', '.'))
  return isNaN(n) ? '0.00' : n.toFixed(2)
}

function fifthBusinessDayOfMonth(date){
  const year = date.getFullYear()
  const month = date.getMonth()
  let business = []
  for(let d=1; d<=14; d++){
    const dt = new Date(year, month, d)
    const wd = dt.getDay()
    if(wd !== 0 && wd !== 6) business.push(dt)
  }
  return business[4] || business[business.length-1]
}

export default function Dashboard(){
  const [rows, setRows] = useState([])

  function addRow(){
    setRows([...rows, { day:'', value:'' }])
  }

  function updateRow(i, key, val){
    const c = [...rows]; c[i][key]=val; setRows(c)
  }

  function exportCSV(){
    const header = 'Dia,Valor,Sobra\n'
    const body = rows.map(r => `${r.day},${r.value},${leftover(r.value)}`).join('\n')
    const blob = new Blob([header+body], { type: 'text/csv;charset=utf-8;' })
    saveAs(blob, 'darkplann.csv')
  }

  function exportTXT(){
    const txt = rows.map(r=>`Dia: ${r.day} | Valor: ${r.value} | Sobra: ${leftover(r.value)}`).join('\n')
    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8;' })
    saveAs(blob, 'darkplann.txt')
  }

  const now = new Date()
  const day20 = new Date(now.getFullYear(), now.getMonth(), 20).getDate().toString()
  const fifth = fifthBusinessDayOfMonth(now).getDate().toString()
  const monthlyTotal = rows.filter(r => r.day===day20 || r.day===fifth)
                          .reduce((s, r) => s + (parseFloat(String(r.value).replace(',','.'))||0), 0)

  return (
    <div className="app-root">
      <header className="app-header">
        <img src="/logo.svg" alt="DarkPlann" className="logo-img" />
        <div className="spacer" />
        <div className="total">Total especial do mês: R$ {monthlyTotal.toFixed(2)}</div>
      </header>

      <main className="app-main">
        <table className="sheet">
          <thead><tr><th>Dia</th><th>Valor</th><th>Sobra</th></tr></thead>
          <tbody>
            {rows.map((r,i)=>(
              <tr key={i}>
                <td><input value={r.day} onChange={e=>updateRow(i,'day',e.target.value)} /></td>
                <td><input value={r.value} onChange={e=>updateRow(i,'value',e.target.value)} /></td>
                <td className="sobra">{leftover(r.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="actions">
          <button className="btn add" onClick={addRow}>Adicionar Linha</button>
          <button className="btn export" onClick={exportCSV}>Exportar CSV</button>
          <button className="btn export" onClick={exportTXT}>Exportar PDF/TXT</button>
        </div>
      </main>
    </div>
  )
}
