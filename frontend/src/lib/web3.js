import { ethers } from 'ethers'
import abiJson from '../abi/MedicalRecord.json'

export function getProvider() {
  if (window.ethereum) return new ethers.BrowserProvider(window.ethereum)
  // read-only: try default
  throw new Error('No injected provider. Open in a browser with MetaMask.')
}

export async function getSigner() {
  const provider = getProvider()
  return provider.getSigner()
}

export function getContract(address, runnerOrProvider) {
  if (!address) throw new Error('Missing contract address')
  return new ethers.Contract(address, abiJson.abi, runnerOrProvider)
}
