import { z } from 'zod'
import dotenv from 'dotenv'

dotenv.config()

const envSchema = z.object({
  RPC_URL: z.string().url('Invalid RPC URL'),
  PRIVATE_KEY: z.string().regex(/^0x[a-fA-F0-9]{64}$/, 'Invalid private key'),
  NETWORK: z.enum(['mainnet', 'testnet']).default('testnet')
})

export const env = envSchema.parse(process.env)
