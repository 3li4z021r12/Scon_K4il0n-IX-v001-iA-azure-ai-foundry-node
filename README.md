# Azure AI Foundry Node.js Test

Proyecto básico en Node.js para conectar con un modelo desplegado en Azure AI Foundry usando @azure-rest/ai-inference.

## Requisitos

- Node.js instalado
- Recurso de Azure AI Foundry
- Modelo desplegado, por ejemplo gpt-4.1-mini
- API Key de Azure
- Endpoint de Azure AI Foundry

## Instalación

Ejecuta:

npm install

## Configuración

Copia el archivo de ejemplo:

cp .env.example .env

Edita el archivo .env y coloca tus datos reales:

AZURE_AI_ENDPOINT=https://TU-RECURSO.services.ai.azure.com/models
AZURE_AI_KEY=TU_API_KEY_AQUI
AZURE_AI_MODEL=gpt-4.1-mini

## Ejecutar

node index.js

## Seguridad

No subas el archivo .env a GitHub. Ese archivo contiene la API key.
