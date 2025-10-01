import 'dotenv/config';
import { ChatOpenAI } from "@langchain/openai";
import { ConversationChain } from "langchain/chains";
import { AlchemystMemory } from "./alchemystMemory";
import { randomUUID } from "crypto";

async function main() {
  console.log("Boot: starting test with env:", {
    OPENAI_API_KEY: process.env.OPENAI_API_KEY ? "set" : "missing",
    ALCHEMYST_AI_API_KEY: process.env.ALCHEMYST_AI_API_KEY ? "set" : "missing",
  });
  const sessionId = randomUUID();
  console.log("Session:", sessionId);

  const memory = new AlchemystMemory({
    apiKey: process.env.ALCHEMYST_AI_API_KEY || "YOUR_ALCHMYST_API_KEY",
    sessionId,
  });

  const model = new ChatOpenAI({
    model: "gpt-5-nano",
    // temperature: 0,
  });

  const chain = new ConversationChain({ llm: model, memory });

  console.log("Invoke #1 ->");
  const first = await chain.invoke({ input: "Hi, my name is Sriram. Sriram is  from Hyderabad." });
  console.log("First reply:", first.response ?? first);

  console.log("Invoke #2 ->");
  const second = await chain.invoke({ input: "Who is Sriram? Where is Sriram from?" });
  console.log("Second reply:", second.response ?? second);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});


