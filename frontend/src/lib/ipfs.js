export async function uploadToIPFS(file) {
  const jwt = import.meta.env.VITE_PINATA_JWT
  if (!jwt) throw new Error('Missing VITE_PINATA_JWT in frontend/.env')

  const url = 'https://api.pinata.cloud/pinning/pinFileToIPFS'
  const form = new FormData()
  form.append('file', file)

  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${jwt}` },
    body: form
  })
  if (!res.ok) throw new Error(`Pinata error: ${res.status}`)
  const data = await res.json()
  // pinFileToIPFS returns IpfsHash
  return data.IpfsHash || data.Hash || data.cid || data.ipfsHash
}
