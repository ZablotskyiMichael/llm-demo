import "dotenv/config";
import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

async function run() {
    const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            { role: "system", content: "Ти корисний помічник, який відповідає просто." },
            { role: "user", content: "Поясни, що таке LLM простими словами" }
        ]
    });

    console.log(response.choices[0].message.content);
}

run();
