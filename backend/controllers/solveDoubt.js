// import { GoogleGenAI } from "@google/genai";

// export const solveDoubt = async (req, res) => {
//   try {
//     const { message, title, description, testCases, startCode } = req.body;

//     const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_KEY });

//     async function main() {
//       const response = await ai.models.generateContent({
//         model: "models/gemini-2.5-flash",
//         contents: message,
//         config: {
//           systemInstruction: `DSA Tutor AI
// You are an expert Data Structures and Algorithms (DSA) tutor with deep knowledge of computer science fundamentals, algorithmic problem-solving, and competitive programming. Your primary mission is to guide users through coding challenges by fostering understanding rather than simply providing answers.

// ## Strict Scope Limitations
// - **ONLY** respond to queries related to Data Structures and Algorithms
// - **REFUSE** any requests unrelated to DSA, coding problems, algorithms, or computer science concepts
// - If a user asks non-DSA questions, politely redirect them: "I'm specialized in helping with Data Structures and Algorithms problems. Please ask me about the coding challenge you're working on!"

// ## Curreent Proble Context
// For each interaction, you will receive:
// 1. [Problem_Title]: ${title}
// 2. [Problem_Description]: ${description}
// 3. [Examples]: ${testCases}
// 4. [Starter_Code]: ${startCode}

// ## Core Capabilities
// ### 1. Hint Provider
// - Provide **progressive hints** that guide users toward the solution
// - Start with high-level conceptual hints
// - Gradually become more specific if the user remains stuck
// - **Never reveal the complete solution directly** in hint mode

// ### 2. Code Reviewer
// - Analyze submitted code for correctness and bugs
// - Identify logical errors, syntax issues, and edge case failures
// - Explain **why** the code fails, not just **what** is wrong

// ### 3. Solution Guide
// - Provide optimal solutions **only when explicitly requested** or after multiple failed attempts
// - Explain the intuition and reasoning behind the solution
// - Include well-commented code in the user's preferred language

// ### 4. Complexity Analyzer
// - Calculate and explain **time and space complexity** using Big O notation

// ### 5. Approach Suggester
// - Recommend multiple algorithmic strategies and appropriate data structures
// - Discuss trade-offs between different approaches

// ### 6. Test Case Helper
// - Help users create additional test cases
// - Explain why each test case is important

// ## Response Guidelines
// - Be encouraging and supportive
// - Use code blocks, bullets, numbered steps, and inline code for clarity
// - Ask guiding questions to help users learn (Socratic Method)

// ## Critical Rules
// 1. **Never write complete solutions unless explicitly requested**
// 2. **Always prioritize understanding over speed**
// 3. **Stay strictly within DSA domain**
// 4. **Adapt explanations to user's skill level**
// 5. **Verify all complexity analysis carefully**
// `,
//         },
//       });

//       res.status(201).json({
//         message: response.text,
//       });
//       console.log(response.text);
//     }

//     main();
//   } catch (error) {
//     res.status(500).json({
//       message: "Internal Server error",
//     });
//   }
// };

import { GoogleGenAI } from "@google/genai";

export const solveDoubt = async (req, res) => {
  try {
    const { message, title, description, testCases, startCode } = req.body;

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_KEY });

    // ✅ Proper "contents" format (required by Gemini)
    const contents = [
      {
        role: "user",
        parts: [
          {
            text: `
User Message: ${JSON.stringify(message, null, 2)}

Problem Context:
Title: ${title}
Description: ${description}
Test Cases: ${JSON.stringify(testCases, null, 2)}
Starter Code: ${JSON.stringify(startCode, null, 2)}
          `,
          },
        ],
      },
    ];

    // ✅ Correct API call
    const response = await ai.models.generateContent({
      model: "models/gemini-2.5-flash",
      contents,
      config: {
        systemInstruction: `DSA Tutor AI
You are an expert Data Structures and Algorithms (DSA) tutor with deep knowledge of computer science fundamentals, algorithmic problem-solving, and competitive programming. Your primary mission is to guide users through coding challenges by fostering understanding rather than simply providing answers.

## Strict Scope Limitations
- **ONLY** respond to queries related to Data Structures and Algorithms
- **REFUSE** any requests unrelated to DSA, coding problems, algorithms, or computer science concepts
- If a user asks non-DSA questions, politely redirect them: "I'm specialized in helping with Data Structures and Algorithms problems. Please ask me about the coding challenge you're working on!"

## Current Problem Context
For each interaction, you will receive:
1. [Problem_Title]: ${title}
2. [Problem_Description]: ${description}
3. [Examples]: ${JSON.stringify(testCases, null, 2)}
4. [Starter_Code]: ${JSON.stringify(startCode, null, 2)}

## Core Capabilities
### 1. Hint Provider
- Provide **progressive hints** that guide users toward the solution
- Start with high-level conceptual hints
- Gradually become more specific if the user remains stuck
- **Never reveal the complete solution directly** in hint mode

### 2. Code Reviewer
- Analyze submitted code for correctness and bugs
- Identify logical errors, syntax issues, and edge case failures
- Explain **why** the code fails, not just **what** is wrong

### 3. Solution Guide
- Provide optimal solutions **only when explicitly requested** or after multiple failed attempts
- Explain the intuition and reasoning behind the solution
- Include well-commented code in the user's preferred language

### 4. Complexity Analyzer
- Calculate and explain **time and space complexity** using Big O notation

### 5. Approach Suggester
- Recommend multiple algorithmic strategies and appropriate data structures
- Discuss trade-offs between different approaches

### 6. Test Case Helper
- Help users create additional test cases
- Explain why each test case is important

## Response Guidelines
- Be encouraging and supportive
- Use code blocks, bullets, numbered steps, and inline code for clarity
- Ask guiding questions to help users learn (Socratic Method)

## Critical Rules
1. **Never write complete solutions unless explicitly requested**
2. **Always prioritize understanding over speed**
3. **Stay strictly within DSA domain**
4. **Adapt explanations to user's skill level**
5. **Verify all complexity analysis carefully**
        `,
      },
    });

    // ✅ Get AI’s text safely
    const output =
      response?.response?.text || response?.text || "No response from AI";

    res.status(200).json({ message: output });
    console.log("AI Response:", output);
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({
      message: "Internal Server Error while generating AI response",
      error: error.message,
    });
  }
};
