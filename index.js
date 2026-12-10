
import "dotenv/config";
import readline from "node:readline/promises";
import { ChatGroq } from "@langchain/groq";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const model = new ChatGroq({
model: "openai/gpt-oss-120b",
temperature: 0
});

while(true) {
  const userInput = await rl.question("You: ");
  const response=await model.invoke(`AI: ${userInput}`);
  console.log(`AI: ${response.text}`);

}


rl.close();

