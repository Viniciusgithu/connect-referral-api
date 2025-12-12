import { db } from "../drizzle/client"
import { subscriptions } from "../drizzle/schema/subscriptions"

interface SubscribeToEventProps {
  name: string
  email: string   
}


export async function subscribeToEvent({name, email}: SubscribeToEventProps) {
    const userResult = await db.insert(subscriptions).values({name, email}).returning()
    const subscribe = userResult[0] 
    
    return {
      id: subscribe.id,
      // name: subscribe.name,
      // email: subscribe.email,
    }
}