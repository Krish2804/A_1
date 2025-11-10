import React, { useEffect, useState } from 'react'
import ConnectButton from './components/ConnectButton'
import RecordUploader from './components/RecordUploader'
import RecordList from './components/RecordList'
import { getProvider, getContract } from './lib/web3'

export default function App() {
  const [account, setAccount] = useState(null)
  const [contractAddress, setContractAddress] = useState(import.meta.env.VITE_CONTRACT_ADDRESS)
  const [provider, setProvider] = useState(null)

  useEffect(() => {
    const p = getProvider()
    setProvider(p)
    if (window.ethereum) {
      window.ethereum.request({ method: 'eth_accounts' }).then((acc) => {
        if (acc && acc.length) setAccount(acc[0])
      })
      window.ethereum.on('accountsChanged', (acc) => setAccount(acc[0] || null))
    }
  }, [])

  return (
    <div style={{ maxWidth: 900, margin: '32px auto', padding: 16, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <h1 style={{ marginBottom: 8 }}>Anju_1 — Decentralized Medical Records</h1>
      <p style={{ opacity: .8, marginTop: 0 }}>Upload a file to IPFS and save the CID on-chain with access controls.</p>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 24 }}>
        <ConnectButton account={account} setAccount={setAccount} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 24 }}>
        <RecordUploader account={account} contractAddress={contractAddress} />
        <RecordList account={account} contractAddress={contractAddress} />
      </div>

      <footer style={{ marginTop: 40, opacity: .7 }}>
        <small>
          Make sure your <code>VITE_CONTRACT_ADDRESS</code> and network match MetaMask.
        </small>
      </footer>
    </div>
  )
}
