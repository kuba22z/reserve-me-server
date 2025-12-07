import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { ValidationPipe } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { type EnvironmentVariables } from './config-validation'
import { type Handler } from 'aws-lambda'
import { type Express } from 'express'
import 'reflect-metadata'

let cachedServer: Handler

const bootstrapServer = async (): Promise<Handler> => {
  if (!cachedServer) {
    const app = await NestFactory.create(AppModule)
    app.useGlobalPipes(new ValidationPipe())
    const configService = app.get<
      ConfigService,
      ConfigService<EnvironmentVariables, true>
    >(ConfigService)

    app.enableCors({
      origin: [configService.get('CLIENT_DOMAIN')],
      methods: ['GET', 'POST'],
      credentials: true,
    })
    await app.init()

    // Wrap the underlying Express app with serverless-http at runtime
    const serverlessLib = (await import('serverless-http')).default
    const expressApp = app.getHttpAdapter().getInstance() as Express
    const handler = serverlessLib(expressApp)

    // Store the lambda handler in the cachedServer variable
    cachedServer = handler
  }
  return cachedServer
}

export const handler: Handler = async (event, context, callback) => {
  context.callbackWaitsForEmptyEventLoop = false
  const server = await bootstrapServer()
  return await server(event, context, callback)
}
