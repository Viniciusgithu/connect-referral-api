import { fastifyCors } from "@fastify/cors";
import { fastifySwagger } from "@fastify/swagger";
import { fastifySwaggerUi } from "@fastify/swagger-ui";
import { fastify } from "fastify";
import { jsonSchemaTransform, serializerCompiler, validatorCompiler, ZodTypeProvider } from "fastify-type-provider-zod";
import env from "./routes/env";
import { subscribeToEventRoute } from "./routes/subscribe-to-event-route";
import { acessInviteLinkRoute } from "./routes/acess-invite-link";

const app = fastify().withTypeProvider<ZodTypeProvider>()

// Configuração do Fastify para tipagem de rotas
app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.register(fastifyCors) // Qualquer frontend possa acessar a API

// app.register(fastifyCors, {origin: ''}) // Restringir acesso a API

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'Connect API',
      description: 'API for Connect',
      version: '1.0.0',
    },
  },
  transform: jsonSchemaTransform
})


app.register(fastifySwaggerUi, {
  routePrefix: '/docs'
})


app.get('/', () => {return 'API is running'})

app.register(subscribeToEventRoute)
app.register(acessInviteLinkRoute)

app.listen({port: env.PORT}).then(() => {console.log("HTTP server running on port " + env.PORT)})