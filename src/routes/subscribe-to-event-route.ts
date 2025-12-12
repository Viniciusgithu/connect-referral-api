import { FastifyPluginAsyncZod } from "fastify-type-provider-zod"
import { z } from "zod"
import { subscribeToEvent } from "../functions/subscribe-to-event"

export const subscribeToEventRoute: FastifyPluginAsyncZod = async (app) => {
  
  app.post('/subscriptions', {
    schema: {
      summary: 'Subscribe to an event',
      tags: ['Subscriptions'],
      body: z.object({
        name: z.string(),
        email: z.string().email(),
      }),
      response: {
        201: z.object({
          id: z.string(),
        })
      }
      
    }
  }, async (request, reply) => {
    const { name, email } = request.body

    const {id} = await subscribeToEvent({name, email})

    return reply.status(201).send({id})
  })

}