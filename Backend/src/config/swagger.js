import swaggerJsdoc from 'swagger-jsdoc';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const configDirectory = dirname(fileURLToPath(import.meta.url));
const routesDirectory = resolve(configDirectory, '../routes');

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'AniDev TCH API',
      version: '1.0.0',
      description: 'REST API documentation for the AniDev TCH platform.',
    },
    servers: [
      {
        url: '/api/v1',
        description: 'API base path',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'string', example: '64f1234567890abcdef12345' },
            full_name: { type: 'string', example: 'Jane Doe' },
            email: { type: 'string', format: 'email', example: 'jane@example.com' },
            phone: { type: 'string', example: '+250700000000' },
            country: { type: 'string', example: 'Rwanda' },
            role: {
              type: 'string',
              enum: ['admin', 'instructor', 'student', 'refugee_intern', 'partner'],
            },
            status: { type: 'string', enum: ['active', 'suspended', 'deleted'] },
          },
        },
        ApiResponse: {
          type: 'object',
          properties: {
            statusCode: { type: 'integer', example: 200 },
            success: { type: 'boolean', example: true },
            message: { type: 'string', example: 'Request successful' },
            data: { type: 'object' },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Invalid email or password' },
          },
        },
      },
    },
  },
  apis: [`${routesDirectory.replaceAll('\\', '/')}/**/*.js`],
};

export default swaggerJsdoc(options);
