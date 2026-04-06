// import axios from 'axios'

// export const getLanguageById = (lang) => {

//     const language = {

//         "c++":54,
//         "java":62,
//         "javascript":63,
//         "python":71
//     }

//     const id = language[lang.toLowerCase()];
//     if (!id) throw new Error(`Language "${lang}" is not supported`);
//     return id;
// }

// export const submitBatch = async (submissions) =>{

// const options = {
//   method: 'POST',
//   url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
//   params: {
//     base64_encoded: 'false',
//     wait:true

//   },
//   headers: {
//     'x-rapidapi-key': '',
//     'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
//     'Content-Type': 'application/json'
//   },
//   data: {
//     submissions
//   }
// };

// async function fetchData() {
// 	try {
// 		const response = await axios.request(options);
// 		return response.data;
// 	} catch (error) {
// 		console.error(error);
// 	}
// }

// return await fetchData();

// }

// const waiting = async(timer) => {
//   setTimeout(() => {
//     return 1;
//   },timer)
// }

// export const submitToken = async (resultToken) => {

// const options = {
//   method: 'GET',
//   url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
//   params: {
//     tokens:resultToken.join(','),
//     base64_encoded: 'false',
//     wait:true,
//     fields: '*'
//   },
//   headers: {
//     'x-rapidapi-key': '',
//     'x-rapidapi-host': 'judge0-ce.p.rapidapi.com'
//   }
// };

// async function fetchData() {
// 	try {
// 		const response = await axios.request(options);
// 		return response.data;
// 	} catch (error) {
// 		console.error(error);
// 	}
// }

// while(true) {
// const result = await fetchData();

// // if the status id is 1 or 2 it means our code has not run yet we have to call this function again to run the code

// const isResultObtained = result.submissions.every((r) => r.status_id > 2);

// if(isResultObtained) {
//   return result.submissions;
// }

// // call the fetchData function again
// // we will wait for 1 sec then only we will call the function
// await waiting(1000);

// }

// }

// utils/ProblemUtility.js
// import axios from "axios";

// export const getLanguageById = (lang) => {
//   const language = {
//     "c++": 54,
//     cpp: 54,
//     java: 62,
//     javascript: 63,
//     python: 71,
//   };

//   if (!lang) return null;
//   return language[lang.toLowerCase()] || null;
// };

// // ✅ Proper delay promise function
// const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// // ✅ Submit batch
// export const submitBatch = async (submissions) => {
//   const options = {
//     method: "POST",
//     url: "https://judge0-ce.p.rapidapi.com/submissions/batch",
//     params: {
//       base64_encoded: "false",
//       wait: false, // MUST be false
//     },
//     headers: {
//       "x-rapidapi-key": "c7b70b9374msh31c170da6b09498p1580ecjsn60c2fe65f706",
//       "x-rapidapi-host": "judge0-ce.p.rapidapi.com",
//       "Content-Type": "application/json",
//     },
//     data: { submissions },
//   };

//   const response = await axios.request(options);
//   return response.data;
// };

// // ✅ Poll until execution done
// export const submitToken = async (tokens) => {
//   const options = {
//     method: "GET",
//     url: "https://judge0-ce.p.rapidapi.com/submissions/batch",
//     params: {
//       tokens: tokens.join(","),
//       base64_encoded: "false",
//       wait: false,
//       fields: "*",
//     },
//     headers: {
//       "x-rapidapi-key": "c7b70b9374msh31c170da6b09498p1580ecjsn60c2fe65f706",
//       "x-rapidapi-host": "judge0-ce.p.rapidapi.com",
//     },
//   };

//   while (true) {
//     const { data } = await axios.request(options);

//     const completed = data.submissions.every((s) => s.status?.id > 2);
//     if (completed) return data.submissions;

//     await wait(1200); // wait 1.2s and check again
//   }
// };

// new

// import axios from "axios";

// // ✅ Map your language names to Judge0 language IDs
// // You can expand this list if you support more languages

// // ✅ Helper function for other files (like userProblem.js)
// export const getLanguageById = (lang) => {
//   const language = {
//     "c++": 54,
//     cpp: 54,
//     java: 62,
//     javascript: 63,
//     python: 71,
//   };
//   return language[lang.toLowerCase()] || null;
// };

// const languageMap = {
//   "C++": 54, // GCC 9.2.0
//   Java: 62, // OpenJDK 13.0.1
//   Python: 71, // Python 3.8.1
//   JavaScript: 63, // Node.js 12.14.0
// };

// export const submitBatch = async (submissions) => {
//   try {
//     console.log("📦 Submitting batch to Judge0:", submissions);

//     const response = await fetch(
//       "https://judge0-ce.p.rapidapi.com/submissions/batch?base64_encoded=false",
//       {
//         method: "POST",
//         headers: {
//           "content-type": "application/json",
//           "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
//           "X-RapidAPI-Key":
//             "3eb9a1e881mshc5a50e7cdf95207p180de4jsn0d233efa46ed", // Make sure this is in your .env
//         },
//         body: JSON.stringify({ submissions }),
//       },
//     );

//     const data = await response.json();
//     console.log("✅ Batch submission response:", data);
//     return data;
//   } catch (error) {
//     console.error("❌ Error in submitBatch:", error);
//     throw error;
//   }
// };

// export const submitToken = async (token) => {
//   try {
//     const response = await fetch(
//       `https://judge0-ce.p.rapidapi.com/submissions/${token}?base64_encoded=false`,
//       {
//         method: "GET",
//         headers: {
//           "content-type": "application/json",
//           "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
//           "X-RapidAPI-Key":
//             "3eb9a1e881mshc5a50e7cdf95207p180de4jsn0d233efa46ed",
//         },
//       },
//     );

//     const data = await response.json();
//     console.log(`✅ Token ${token} result:`, data);
//     return data;
//   } catch (error) {
//     console.error("❌ Error in submitToken:", error);
//     throw error;
//   }
// };

// /**
//  * ✅ Executes code on Judge0 API and returns its output.
//  * @param {string} language - Programming language name (e.g., "C++", "Python")
//  * @param {string} sourceCode - Complete code to execute
//  * @param {string} stdin - Input data for the program
//  * @returns {Promise<{output: string, stderr?: string, compile_output?: string}>}
//  */
// export const runJudge0 = async (language, sourceCode, stdin) => {
//   try {
//     const language_id = languageMap[language];
//     if (!language_id) {
//       throw new Error(`Unsupported language: ${language}`);
//     }

//     const payload = {
//       source_code: sourceCode,
//       language_id,
//       stdin,
//     };

//     // ⚙️ Make request to Judge0 CE (use RapidAPI or your local instance)
//     const response = await axios.post(
//       "https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true",
//       payload,
//       {
//         headers: {
//           "X-RapidAPI-Key":
//             "3eb9a1e881mshc5a50e7cdf95207p180de4jsn0d233efa46ed", // ⚠️ Must set in .env
//           "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
//           "Content-Type": "application/json",
//         },
//       },
//     );

//     const result = response.data;

//     // ✅ Return output safely
//     return {
//       output: result.stdout || "",
//       stderr: result.stderr || "",
//       compile_output: result.compile_output || "",
//     };
//   } catch (error) {
//     console.error(
//       "❌ Judge0 execution error:",
//       error.response?.data || error.message,
//     );
//     return {
//       output: "",
//       stderr: error.response?.data?.stderr || "",
//       compile_output: error.response?.data?.compile_output || "",
//     };
//   }
// };

// /**
//  * ✅ Validates a reference solution against all visible test cases.
//  * @param {string} language
//  * @param {string} completeCode
//  * @param {Array<{input: string, output: string}>} testCases
//  * @returns {Promise<boolean>} True if all test cases pass, else false.
//  */
// export const validateReferenceSolution = async (
//   language,
//   completeCode,
//   testCases,
// ) => {
//   console.log(`🧩 Validating reference solution for ${language}`);

//   for (const testCase of testCases) {
//     const { input, output: expectedOutput } = testCase;
//     console.log(`▶️ Running test case:`, input);

//     const result = await runJudge0(language, completeCode, input);

//     if (result.compile_output) {
//       console.error("❌ Compilation error:", result.compile_output);
//       return false;
//     }

//     if (result.stderr) {
//       console.error("❌ Runtime error:", result.stderr);
//       return false;
//     }

//     // ⚠️ Trim both outputs to ignore extra spaces/newlines
//     const actual = result.output?.trim();
//     const expected = expectedOutput?.trim();

//     if (actual !== expected) {
//       console.error(`❌ Failed test case for ${language}`);
//       console.log("Expected:", expected);
//       console.log("Got:", actual);
//       return false;
//     }

//     console.log(`✅ Passed test case for ${language}`);
//   }

//   console.log(`✅ All test cases passed for ${language}`);
//   return true;
// };

import axios from "axios";

// ✅ Map your language names to Judge0 language IDs
export const getLanguageById = (lang) => {
  const language = {
    "c++": 54,
    cpp: 54,
    java: 62,
    javascript: 63,
    python: 71,
  };
  return language[lang.toLowerCase()] || null;
};

const languageMap = {
  "C++": 54,
  Java: 62,
  Python: 71,
  JavaScript: 63,
};

// export const submitBatch = async (submissions) => {
//   try {
//     console.log("📦 Submitting batch to Judge0:", submissions);

//     const response = await fetch(
//       "https://judge0-ce.p.rapidapi.com/submissions/batch?base64_encoded=false",
//       {
//         method: "POST",
//         headers: {
//           "content-type": "application/json",
//           "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
//           "X-RapidAPI-Key":
//             "3eb9a1e881mshc5a50e7cdf95207p180de4jsn0d233efa46ed",
//         },
//         body: JSON.stringify({ submissions }),
//       },
//     );

//     const data = await response.json();
//     console.log("✅ Batch submission response:", data);
//     return data;
//   } catch (error) {
//     console.error("❌ Error in submitBatch:", error);
//     throw error;
//   }
// };

export const submitBatch = async (submissions) => {
  try {
    // Guard: don't submit empty batch
    if (!submissions || submissions.length === 0) {
      console.warn("⚠️ No submissions to process");
      return [];
    }

    console.log("📦 Submitting batch to Judge0:", submissions);

    const response = await fetch(
      "https://judge0-ce.p.rapidapi.com/submissions/batch?base64_encoded=false",
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
          "X-RapidAPI-Key":
            "3eb9a1e881mshc5a50e7cdf95207p180de4jsn0d233efa46ed",
        },
        body: JSON.stringify({ submissions }),
      },
    );

    const data = await response.json();
    console.log("✅ Batch submission response:", data);

    // Guard: ensure we always return an array
    if (!Array.isArray(data)) {
      console.error("❌ Unexpected response from Judge0:", data);
      throw new Error(data?.error || "Invalid response from Judge0");
    }

    return data;
  } catch (error) {
    console.error("❌ Error in submitBatch:", error);
    throw error;
  }
};

// ✅ FIXED: Add retry logic for fetching results
export const submitToken = async (tokens, retries = 10, delay = 500) => {
  try {
    // If single token passed as string, convert to array
    const tokenArray = Array.isArray(tokens) ? tokens : [tokens];

    // Wait initial delay for Judge0 to process
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Fetch all tokens with retry logic
    const results = await Promise.all(
      tokenArray.map((token) => fetchSingleToken(token, retries, delay)),
    );

    return results;
  } catch (error) {
    console.error("❌ Error in submitToken:", error);
    throw error;
  }
};

// ✅ Helper function to fetch a single token with retry
const fetchSingleToken = async (token, retries, delay) => {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(
        `https://judge0-ce.p.rapidapi.com/submissions/${token}?base64_encoded=false`,
        {
          method: "GET",
          headers: {
            "content-type": "application/json",
            "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
            "X-RapidAPI-Key":
              "3eb9a1e881mshc5a50e7cdf95207p180de4jsn0d233efa46ed",
          },
        },
      );

      // Check if response is ok
      if (!response.ok) {
        console.log(
          `❌ Response not OK for token ${token}: ${response.status}`,
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
        continue;
      }

      // Get response text first
      const responseText = await response.text();

      if (!responseText || responseText.trim() === "") {
        console.log(
          `⏳ Empty response for token ${token}, retrying... (${i + 1}/${retries})`,
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
        continue;
      }

      // Parse JSON
      const data = JSON.parse(responseText);

      // Check if still processing (status.id: 1=In Queue, 2=Processing)
      if (data.status && data.status.id <= 2) {
        console.log(
          `⏳ Token ${token} still processing... (${i + 1}/${retries}) Status: ${data.status.description}`,
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
        continue;
      }

      // Success - return result
      console.log(`✅ Token ${token} result:`, data);
      return data;
    } catch (error) {
      console.log(
        `❌ Attempt ${i + 1} failed for token ${token}:`,
        error.message,
      );

      if (i === retries - 1) {
        throw new Error(
          `Failed to get result for token ${token} after ${retries} attempts`,
        );
      }

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw new Error(`Timeout for token ${token} - Judge0 took too long`);
};

/**
 * ✅ Executes code on Judge0 API and returns its output.
 */
export const runJudge0 = async (language, sourceCode, stdin) => {
  try {
    const language_id = languageMap[language];
    if (!language_id) {
      throw new Error(`Unsupported language: ${language}`);
    }

    const payload = {
      source_code: sourceCode,
      language_id,
      stdin,
    };

    const response = await axios.post(
      "https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true",
      payload,
      {
        headers: {
          "X-RapidAPI-Key":
            "3eb9a1e881mshc5a50e7cdf95207p180de4jsn0d233efa46ed",
          "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
          "Content-Type": "application/json",
        },
      },
    );

    const result = response.data;

    return {
      output: result.stdout || "",
      stderr: result.stderr || "",
      compile_output: result.compile_output || "",
    };
  } catch (error) {
    console.error(
      "❌ Judge0 execution error:",
      error.response?.data || error.message,
    );
    return {
      output: "",
      stderr: error.response?.data?.stderr || "",
      compile_output: error.response?.data?.compile_output || "",
    };
  }
};

/**
 * ✅ Validates a reference solution against all visible test cases.
 */
export const validateReferenceSolution = async (
  language,
  completeCode,
  testCases,
) => {
  console.log(`🧩 Validating reference solution for ${language}`);

  for (const testCase of testCases) {
    const { input, output: expectedOutput } = testCase;
    console.log(`▶️ Running test case:`, input);

    const result = await runJudge0(language, completeCode, input);

    if (result.compile_output) {
      console.error("❌ Compilation error:", result.compile_output);
      return false;
    }

    if (result.stderr) {
      console.error("❌ Runtime error:", result.stderr);
      return false;
    }

    const actual = result.output?.trim();
    const expected = expectedOutput?.trim();

    if (actual !== expected) {
      console.error(`❌ Failed test case for ${language}`);
      console.log("Expected:", expected);
      console.log("Got:", actual);
      return false;
    }

    console.log(`✅ Passed test case for ${language}`);
  }

  console.log(`✅ All test cases passed for ${language}`);
  return true;
};
