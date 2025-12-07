import * as jwt from 'jsonwebtoken'
import { NextRequest } from 'next/server'

const JWT_SECRET = process.env.JWT_SECRET || 'sua-chave-secreta-muito-forte-aqui'

export interface TokenPayload {
  userId: string
  email: string
  tipo: string
}

export function generateToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload
    console.log('Token verificado com sucesso:', decoded.email)
    return decoded
  } catch (error) {
    console.error('Erro ao verificar token:', error instanceof Error ? error.message : error)
    return null
  }
}

export function getTokenFromRequest(req: NextRequest): string | null {
  // Primeiro tenta pegar do cookie
  const tokenFromCookie = req.cookies.get('token')?.value
  if (tokenFromCookie) {
    return tokenFromCookie
  }
  
  // Se não tiver no cookie, tenta do header Authorization
  const authHeader = req.headers.get('authorization')
  if (!authHeader?.startsWith('Bearer ')) {
    return null
  }
  return authHeader.substring(7)
}

export function getUserFromRequest(req: NextRequest): TokenPayload | null {
  const token = getTokenFromRequest(req)
  if (!token) return null
  return verifyToken(token)
}
