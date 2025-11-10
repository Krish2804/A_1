import React from 'react'

export default function ConnectButton({ account, setAccount }) {
  const connect = async () => {
    if (!window.ethereum) return alert('MetaMask not found')
    const acc = await window.ethereum.request({ method: 'eth_requestAccounts' })
    setAccount(acc[0])
  }

  return (
    <button onClick={connect} style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid #ccc' }}>
      {account ? `Connected: ${account.slice(0,6)}...${account.slice(-4)}` : 'Connect MetaMask'}
    </button>
  )
}
