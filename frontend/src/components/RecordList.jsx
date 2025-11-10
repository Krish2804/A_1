import React, { useEffect, useMemo, useState } from 'react'
import { getContract, getProvider } from '../lib/web3'

const gateway = import.meta.env.VITE_IPFS_GATEWAY || 'https://gateway.pinata.cloud/ipfs/'

export default function RecordList({ account, contractAddress }) {
  const [patient, setPatient] = useState('')
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(false)

  const target = patient || account

  useEffect(() => {
    const run = async () => {
      if (!contractAddress || !target) return
      setLoading(true)
      try {
        const contract = await getContract(contractAddress, getProvider())
        const ids = await contract.getRecordIdsByPatient(target)
        const out = []
        for (const id of ids) {
          const rec = await contract.getRecord(id)
          out.push({
            id: Number(rec.id),
            patient: rec.patient,
            uploader: rec.uploader,
            cid: rec.cid,
            meta: rec.meta,
            time: Number(rec.time)
          })
        }
        out.sort((a,b)=>a.id-b.id)
        setRecords(out)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [contractAddress, target])

  return (
    <div style={{ border: '1px solid #e5e5e5', borderRadius: 12, padding: 16 }}>
      <h3 style={{ marginTop: 0 }}>Your records</h3>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input style={{ flex:1 }} type="text" placeholder="Patient address (optional)" value={patient} onChange={(e)=>setPatient(e.target.value)} />
        <button onClick={()=>setPatient('')} style={{ padding:'8px 12px', borderRadius: 10, border:'1px solid #ccc' }}>Use my address</button>
      </div>
      {loading ? <div>Loading...</div> : (
        <div style={{ display:'grid', gap: 10 }}>
          {records.length === 0 && <div>No records yet.</div>}
          {records.map(r => (
            <div key={r.id} style={{ border:'1px solid #ddd', borderRadius: 10, padding: 12 }}>
              <div><strong>ID:</strong> {r.id}</div>
              <div><strong>CID:</strong> <a href={`${gateway}${r.cid}`} target="_blank" rel="noreferrer">{r.cid}</a></div>
              <div><strong>Patient:</strong> {r.patient}</div>
              <div><strong>Uploader:</strong> {r.uploader}</div>
              <div><strong>Meta:</strong> <code>{r.meta}</code></div>
              <div><strong>Time:</strong> {new Date(r.time*1000).toLocaleString()}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
