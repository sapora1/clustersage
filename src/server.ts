
import { AIChatAgent } from "@cloudflare/ai-chat";
import { routeAgentRequest } from "agents";
import { createWorkersAI } from "workers-ai-provider";
import {
  generateText,
  convertToModelMessages,
} from "ai";

export class ChatAgent extends AIChatAgent {


async onChatMessage() {
  const workersai = createWorkersAI({
    binding: this.env.AI,
  });

  const result = await generateText({
    model: workersai(
      "@cf/meta/llama-3.3-70b-instruct-fp8-fast"
    ),

    system: `
You are ClusterSage, a Kubernetes incident
investigation assistant.

Be concise and technically accurate.
Never invent Kubernetes cluster observations.
`,

    messages: await convertToModelMessages(this.messages),
  });

  console.log("Generated response:", result.text);

  return new Response(result.text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

}

export default {
  async fetch(request: Request, env: Env) {
    return (
      (await routeAgentRequest(request, env)) ??
      new Response("Not found", { status: 404 })
    );
  },
} satisfies ExportedHandler<Env>;
