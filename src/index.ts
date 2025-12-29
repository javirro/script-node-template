import { env } from './config'

console.log('Hello, Script Node!')
console.log(`Connecting to ${env.NETWORK} at ${env.RPC_URL}`)
// env.RPC_URL is type-safe and validated ✅
