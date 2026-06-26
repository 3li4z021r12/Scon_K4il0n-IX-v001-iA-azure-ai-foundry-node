require("dotenv").config();

const ModelClient = require("@azure-rest/ai-inference").default;
const { isUnexpected } = require("@azure-rest/ai-inference");
const { AzureKeyCredential } = require("@azure/core-auth");

function limpiarEndpoint(endpoint) {
  if (!endpoint) return "";

  let limpio = endpoint.trim();

  while (limpio.endsWith("/")) {
    limpio = limpio.slice(0, -1);
  }

  if (!limpio.endsWith("/models")) {
    limpio = limpio + "/models";
  }

  return limpio;
}

const endpoint = limpiarEndpoint(process.env.AZURE_AI_ENDPOINT);
const key = process.env.AZURE_AI_KEY;
const model = process.env.AZURE_AI_MODEL;

function validarConfig() {
  if (!endpoint) {
    throw new Error("Falta AZURE_AI_ENDPOINT en el archivo .env");
  }

  if (!key) {
    throw new Error("Falta AZURE_AI_KEY en el archivo .env");
  }

  if (!model) {
    throw new Error("Falta AZURE_AI_MODEL en el archivo .env");
  }
}

async function main() {
  validarConfig();

  console.log("Conectando con Azure AI Foundry...");
  console.log("Endpoint usado:", endpoint);
  console.log("Modelo/deployment usado:", model);

  const client = ModelClient(endpoint, new AzureKeyCredential(key));

  const response = await client.path("/chat/completions").post({
    body: {
      model: model,
      messages: [
        {
          role: "system",
          content: "Eres un asistente útil, claro y breve."
        },
        {
          role: "user",
          content: "Hola. Responde con una frase corta para confirmar que la conexión funciona."
        }
      ],
      max_tokens: 200,
      temperature: 0.7
    }
  });

  if (isUnexpected(response)) {
    console.error("\nError de Azure:");
    console.error("Status:", response.status);
    console.error("Detalle:", JSON.stringify(response.body, null, 2));

    if (response.status === "401") {
      console.error("\nDiagnóstico probable:");
      console.error("La API key está mal, está vacía o no corresponde a este recurso.");
    }

    if (response.status === "403") {
      console.error("\nDiagnóstico probable:");
      console.error("La clave no tiene permisos o el recurso no permite esta operación.");
    }

    if (response.status === "404") {
      console.error("\nDiagnóstico probable:");
      console.error("El endpoint está mal, el modelo/deployment no existe o la ruta no corresponde.");
      console.error("Revisa especialmente AZURE_AI_ENDPOINT y AZURE_AI_MODEL.");
    }

    return;
  }

  const respuesta = response.body?.choices?.[0]?.message?.content;

  console.log("\nRespuesta del modelo:");
  console.log(respuesta || "No se recibió contenido en la respuesta.");
}

main().catch((error) => {
  console.error("\nError general:");
  console.error(error.message);
});
