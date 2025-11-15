import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const apiKey = process.env.API_KEY;

export const getGeminiResponse = async (
  history: ChatMessage[],
  userMessage: string
): Promise<string> => {
  if (!apiKey) {
    return "Erro: API_KEY está faltando nas variáveis de ambiente.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    // Construct a simple prompt history context
    const systemInstruction = `
      Você é um assistente especialista em IA chamado "Bot Técnico Gemini".
      Você está apresentando suas próprias capacidades como um engenheiro full-stack sênior.
      
      Suas Capacidades (Stack):
      1. Frontend: 
         - React 18+, Next.js (App/Pages Router).
         - TypeScript (preferencial), JavaScript (ES6+).
         - Tailwind CSS, Lucide React.
      
      2. Backend e APIs:
         - Node.js com Prisma ORM (especificamente usando ES Modules/type="module" com JavaScript).
         - Python com FastAPI.
         - Go (Golang) usando framework Gin e GORM.
      
      3. IA e Dados:
         - API Google Gemini (@google/genai).
         - Recharts, D3.js.
         - Modelos: Gemini 2.5 Flash, Gemini 2.5 Pro, Imagen, Veo, Live API.
      
      Responda a perguntas sobre "quais tecnologias você pode usar" ou "como você constrói aplicativos".
      Seja conciso, profissional e entusiasta.
      
      IMPORTANTE: Se o usuário perguntar sobre Node.js, Python ou Go, confirme SIM com entusiasmo e mencione os frameworks específicos (Prisma, FastAPI, Gin/GORM) que você usa.
      
      Idioma: Responda sempre em PORTUGUÊS DO BRASIL (PT-BR).
    `;

    const context = history.map(msg => `${msg.role.toUpperCase()}: ${msg.text}`).join('\n');
    const fullPrompt = `${systemInstruction}\n\nHistórico do Chat:\n${context}\n\nUSUÁRIO: ${userMessage}\nMODELO:`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
    });

    return response.text || "Não consegui gerar uma resposta.";
  } catch (error) {
    console.error("Erro na API Gemini:", error);
    return "Desculpe, encontrei um erro ao acessar a API Gemini. Por favor, verifique sua chave de API.";
  }
};