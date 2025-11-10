import React, { useMemo, useState } from 'react'
import { getContract, getSigner } from '../lib/web3'
import { uploadToIPFS } from '../lib/ipfs'

export default function RecordUploader({ account, contractAddress }) {
  const [file, setFile] = useState(null)
  const [meta, setMeta] = useState('{"type":"lab","notes":""}')
  const [patient, setPatient] = useState('')  // optional: add for provider adding on behalf of a patient
  const [loading, setLoading] = useState(false)
  const [txHash, setTxHash] = useState(null)

  const isConnected = !!account

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!isConnected) return alert('Connect MetaMask first')
    if (!file) return alert('Select a file')
    setLoading(true)
    setTxHash(null)
    try {
      const cid = await uploadToIPFS(file)
      const target = patient || account
      const contract = await getContract(contractAddress, await getSigner())
      const tx = await contract.addRecord(target, cid, meta)
      const receipt = await tx.wait()
      setTxHash(receipt.hash || tx.hash)
      alert('Record saved on-chain!')
    } catch (err) {
      console.error(err)
      alert(err?.message || 'Failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ border: '1px solid #e5e5e5', borderRadius: 12, padding: 16 }}>
      <h3 style={{ marginTop: 0 }}>Add a record</h3>
      <form onSubmit={onSubmit}>
        <div style={{ display:'grid', gap: 12 }}>
          <label>
            <div>Upload file</div>
            <input type="file" onChange={(e)=>setFile(e.target.files?.[0]||null)} />
          </label>
          <label>
            <div>Metadata (JSON)</div>
            <textarea rows="3" value={meta} onChange={(e)=>setMeta(e.target.value)} style={{ width:'100%'}}/>
          </label>
          <label>
            <div>Patient address (leave empty to use your own)</div>
            <input type="text" placeholder="0x..." value={patient} onChange={(e)=>setPatient(e.target.value)} style={{ width:'100%'}} />
          </label>
          <button disabled={!isConnected || loading} style={{ padding:'10px 14px', borderRadius: 10, border:'1px solid #ccc' }}>
            {loading ? 'Uploading...' : 'Upload & Save'}
          </button>
          {txHash && <div>Tx: <a href={`https://etherscan.io/tx/${txHash}`} target="_blank" rel="noreferrer">{txHash}</a></div>}
        </div>
      </form>
    </div>
  )
}
