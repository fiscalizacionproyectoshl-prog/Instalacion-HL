import { GoogleGenAI } from "@google/genai";
import { InstallationData } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize only if key exists to avoid immediate crash, though usage will fail if missing
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateInstallationReport = async (data: InstallationData): Promise<string> => {
  if (!ai) {
    throw new Error("API Key configuration missing.");
  }

  const model = "gemini-3-flash-preview";

  const prompt = `
    Actúa como un supervisor técnico de instalaciones eléctricas.
    Genera un reporte técnico breve y profesional (en texto plano) basado en los siguientes datos recolectados en campo.
    Si hay voltajes fuera de rango (normalmente 110V-127V o 220V fase-fase), menciónalo como advertencia.

    Datos:
    Cliente: ${data.clientName}
    Dirección: ${data.address}
    
    Materiales Usados:
    ${data.materials.filter(m => m.quantity > 0).map(m => `- ${m.name}: ${m.quantity} ${m.unit}`).join('\n')}

    Actividades Realizadas:
    ${data.activities.filter(a => a.completed).map(a => `- ${a.description}`).join('\n')}

    Voltajes Medidos:
    L1-N: ${data.voltages.l1n}V
    L2-N: ${data.voltages.l2n}V
    L1-L2: ${data.voltages.l1l2}V

    Notas del técnico: ${data.notes}
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    return response.text || "No se pudo generar el reporte.";
  } catch (error) {
    console.error("Error generating report:", error);
    return "Error al conectar con el servicio de IA. Por favor verifique su conexión.";
  }
};