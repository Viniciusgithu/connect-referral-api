import { FastifyPluginAsyncZod } from "fastify-type-provider-zod"
import { z } from "zod"
import env from "./env"
import { acessInviteLink } from "../functions/acess-invite-link"
// import { redis } from "../redis/client"

export const acessInviteLinkRoute: FastifyPluginAsyncZod = async (app) => {
  
  app.get('/invites/:id', {
    schema: {
      summary: 'Access an invite link',
      tags: ['Invites - Referral'],
      params: z.object({
        id: z.string(),
      }),
      response: {
        201: z.object({
          id: z.string(),
        })
      }
      
    }
  }, async (request, reply) => {
    const { id } = request.params

    await acessInviteLink({id})

    // console.log(await redis.hgetall('accesses'))

    const redirectUrl = new URL(env.WEB_URL)

    redirectUrl.searchParams.set('referrer', id)

    return reply.redirect(redirectUrl.toString(), 302)
  })

}