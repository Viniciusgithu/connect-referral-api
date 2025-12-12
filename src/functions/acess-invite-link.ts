import { db } from "../drizzle/client"
import { subscriptions } from "../drizzle/schema/subscriptions"
import { redis } from "../redis/client"

interface AcessInviteLinkProps {
  id: string
}

// Incrementa o contador de acessos de um link de convite 
export async function acessInviteLink({id}: AcessInviteLinkProps) {
    await redis.hincrby('accesses', id, 1)
}