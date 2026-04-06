// import express from "express";
// import Problem from "../models/problem.js";
// import Submission from "../models/submission.js";
// import {
//   getLanguageById,
//   submitBatch,
//   submitToken,
// } from "../utils/ProblemUtility.js";
// import user from "../models/user.js";

// export const submitCode = async (req, res) => {
//   try {
//     const userId = req.user._id; // apna user jab logged in hai toh uske cookies mai hai ye

//     const { id: problemId } = req.params;

//     let { code, language } = req.body;

//     if (!userId || !problemId || !code || !language) {
//       return res.status(400).send("Some Fields are missiong");
//     }

//     // for frontend
//     if (language == "cpp") {
//       language = "c++";
//     }

//     // fetch the problem from the database => ye kyu karrahe hai => jab tak apan problem ko fetch nhi karenge tab tak apne ko pata kaise chalega ke test cases kya hai

//     const problem = await Problem.findById(problemId);

//     if (!problem) {
//       return res.status(404).send("Problem is missing");
//     }

//     // iss problem se apne ko hiddenTestCases milenge

//     // user ne jo code bheja hai woh pahile apan db mai store karadenge and its status will be marked as pending
//     // then we will give that code to judge0 , agar code successfully run hogaya then we will update the status of it
//     // uss code ke bare mai jitni bhi information hai woh apan store karenege => userId , problemId , code , language like this

//     const submittedResult = await Submission.create({
//       userId,
//       problemId,
//       code,
//       language,
//       testCasesPassed: 0,
//       status: "pending",
//       testCasesTotal: problem.hiddenTestCases.length,
//     });

//     // give the code to the judge0

//     // firstly we have to know the language id

//     const languageId = getLanguageById(language); // this will return a id for the corresponding language

//     // then create the submission

//     const submissions = problem.hiddenTestCases.map((testcase) => ({
//       source_code: code,
//       language_id: languageId,
//       stdin: testcase.input,
//       expected_output: testcase.output,
//     }));

//     // submit all things to the judge0

//     const submissionResult = await submitBatch(submissions);

//     // get the token
//     const resultToken = submissionResult.map((value) => value.token);

//     const testResult = await submitToken(resultToken);

//     // update the db
//     // runtime of code => if we have 3 testcases let's say first test case required 2sec , then 2nd testcase required 3sec , then 3rd testcase required 1sec => so totalRunTime will be 6(addtion of all)
//     // memory of the code => 1st testcase required 100kb , 2nd required 200kb , 3rd testcase required 150kb => so jab 1st run hoagaya then uski memory release hojayege adn when 2nd run completed then its memory will be released so we required totalMeory as Max(memory of all testcase)

//     let testCasesPassed = 0;
//     let runtime = 0;
//     let memory = 0;
//     let status = "accepted";
//     let errorMessage = null;
//     for (const test of testResult) {
//       if (test.status_id == 3) {
//         testCasesPassed++;
//         runtime = runtime + parseFloat(test.time);
//         memory = Math.max(memory, test.memory);
//       } else {
//         if (test.status_id == 4) {
//           status = "error";
//           errorMessage = test.stderr;
//         } else {
//           status = "wrong";
//           errorMessage = test.stderr;
//         }
//       }
//     }

//     // Store the result in Database in Submission

//     submittedResult.status = status;
//     submittedResult.testCasesPassed = testCasesPassed;
//     submittedResult.errorMessage = errorMessage;
//     submittedResult.memory = memory;
//     submittedResult.runtime = runtime;

//     await submittedResult.save();

//     // problemId will be inserted in user schema if it not present already otherwise wwe will insert it

//     if (!req.user.problemSolved.includes(problemId)) {
//       req.user.problemSolved.push(problemId);
//       await req.user.save();
//     }

//     res.status(201).send(submittedResult);
//   } catch (error) {
//     res.send(500).send("Error:  " + error);
//   }
// };

// // same code rahega submitWala bas idhar apan database mai store nhi karenge and we will run the code on visible test cases only
// export const runCode = async (req, res) => {
//   try {
//     const userId = req.user._id; // apna user jab logged in hai toh uske cookies mai hai ye

//     const { id: problemId } = req.params;

//     const { code, language } = req.body;

//     if (!userId || !problemId || !code || !language) {
//       return res.status(400).send("Some Fields are missiong");
//     }

//     // fetch the problem from the database => ye kyu karrahe hai => jab tak apan problem ko fetch nhi karenge tab tak apne ko pata kaise chalega ke test cases kya hai

//     const problem = await Problem.findById(problemId);

//     if (!problem) {
//       return res.status(404).send("Problem is missing");
//     }

//     // iss problem se apne ko hiddenTestCases milenge

//     // user ne jo code bheja hai woh pahile apan db mai store karadenge and its status will be marked as pending
//     // then we will give that code to judge0 , agar code successfully run hogaya then we will update the status of it
//     // uss code ke bare mai jitni bhi information hai woh apan store karenege => userId , problemId , code , language like this

//     // remove this part
//     // const submittedResult = await Submission.create({
//     //   userId,
//     //   problemId,
//     //   code,
//     //   language,
//     //   testCasesPassed: 0,
//     //   status: "pending",
//     //   testCasesTotal: problem.hiddenTestCases.length,
//     // });

//     // give the code to the judge0

//     // firstly we have to know the language id

//     const languageId = getLanguageById(language); // this will return a id for the corresponding language

//     // then create the submission

//     // idhar change hua hai
//     const submissions = problem.visibleTestCases.map((testcase) => ({
//       source_code: code,
//       language_id: languageId,
//       stdin: testcase.input,
//       expected_output: testcase.output,
//     }));

//     // submit all things to the judge0

//     const submissionResult = await submitBatch(submissions);

//     // get the token
//     const resultToken = submissionResult.map((value) => value.token);

//     const testResult = await submitToken(resultToken);

//     // update the db
//     // runtime of code => if we have 3 testcases let's say first test case required 2sec , then 2nd testcase required 3sec , then 3rd testcase required 1sec => so totalRunTime will be 6(addtion of all)
//     // memory of the code => 1st testcase required 100kb , 2nd required 200kb , 3rd testcase required 150kb => so jab 1st run hoagaya then uski memory release hojayege adn when 2nd run completed then its memory will be released so we required totalMeory as Max(memory of all testcase)

//     // let testCasesPassed = 0;
//     // let runtime = 0;
//     // let memory = 0;
//     // let status = "accepted";
//     // let errorMessage = null;
//     // for (const test of testResult) {
//     //   if (test.status_id == 3) {
//     //     testCasesPassed++;
//     //     runtime = runtime + parseFloat(test.time);
//     //     memory = Math.max(memory, test.memory);
//     //   } else {
//     //     if (test.status_id == 4) {
//     //       status = "error";
//     //       errorMessage = test.stderr;
//     //     } else {
//     //       status = "wrong";
//     //       errorMessage = test.stderr;
//     //     }
//     //   }
//     // }

//     // Store the result in Database in Submission

//     // submittedResult.status = status;
//     // submittedResult.testCasesPassed = testCasesPassed;
//     // submittedResult.errorMessage = errorMessage;
//     // submittedResult.memory = memory;
//     // submittedResult.runtime = runtime;

//     // await submittedResult.save();

//     // problemId will be inserted in user schema if it not present already otherwise wwe will insert it

//     // if (!req.user.problemSolved.includes(problemId)) {
//     //   req.user.problemSolved.push(problemId);
//     //   await req.user.save();
//     // }

//     res.status(201).send(testResult);
//   } catch (error) {
//     res.send(500).send("Error:  " + error);
//   }
// };

// import express from "express";
// import Problem from "../models/problem.js";
// import Submission from "../models/submission.js";
// import {
//   getLanguageById,
//   submitBatch,
//   submitToken,
// } from "../utils/ProblemUtility.js";
// import user from "../models/user.js";

// export const runCode = async (req, res) => {
//   try {
//     const { id: problemId } = req.params;
//     const { code, language } = req.body;

//     if (!problemId || !code || !language) {
//       return res.status(400).send("Some fields are missing");
//     }

//     const problem = await Problem.findById(problemId);
//     if (!problem) return res.status(404).send("Problem not found");

//     const lang = language === "cpp" ? "c++" : language;
//     const languageId = getLanguageById(lang);

//     const submissions = problem.visibleTestCases.map((tc) => ({
//       source_code: code,
//       language_id: languageId,
//       stdin: tc.input,
//       expected_output: tc.output,
//     }));

//     const submissionResult = await submitBatch(submissions);
//     const tokens = submissionResult.map((s) => s.token);
//     const results = await submitToken(tokens);

//     // Format results for frontend
//     const formattedResults = results.map((r, idx) => ({
//       input: problem.visibleTestCases[idx].input,
//       expected: problem.visibleTestCases[idx].output,
//       output: r.stdout?.trim() || "",
//       passed:
//         r.status?.id === 3 &&
//         r.stdout?.trim() === problem.visibleTestCases[idx].output,
//     }));

//     res.status(201).json(formattedResults);
//   } catch (error) {
//     console.error(error);
//     res.status(500).send("Error: " + error.message);
//   }
// };

// export const submitCode = async (req, res) => {
//   try {
//     console.log("=== submitCode HIT ===");
//     console.log("req.user:", req.user);
//     console.log("req.params:", req.params);
//     console.log("req.body keys:", Object.keys(req.body));
//     console.log("body values:", {
//       hasCode: !!req.body.code,
//       codeLength: req.body.code?.length,
//       language: req.body.language,
//     });

//     const userId = req.user._id;
//     const { id: problemId } = req.params;
//     let { code, language } = req.body;

//     console.log("submitCode called with:", {
//       userId,
//       problemId,
//       hasCode: !!code,
//       language,
//       bodyKeys: Object.keys(req.body),
//     });

//     if (!userId || !problemId || !code || !language) {
//       // 🔍 AND THIS
//       console.log("400 triggered — missing fields:", {
//         userId: !!userId,
//         problemId: !!problemId,
//         code: !!code,
//         language: !!language,
//       });
//       return res.status(400).send("Some fields are missing");
//     }

//     // Validate required fields
//     if (!userId || !problemId || !code || !language) {
//       return res.status(400).send("Some fields are missing");
//     }

//     // Fetch problem
//     // const problem = await Problem.findById(problemId);
//     // if (!problem) return res.status(404).send("Problem not found");

//     const problem = await Problem.findById(problemId);
//     console.log("Problem found:", !!problem);
//     console.log("Hidden test cases:", problem?.hiddenTestCases?.length);
//     if (!problem) return res.status(404).send("Problem not found");

//     // Guard: check hidden test cases exist
//     if (!problem.hiddenTestCases || problem.hiddenTestCases.length === 0) {
//       return res
//         .status(400)
//         .json({ error: "No hidden test cases found for this problem" });
//     }

//     // Language mapping
//     language = language === "cpp" ? "c++" : language;
//     const languageId = getLanguageById(language);

//     if (!languageId) {
//       return res
//         .status(400)
//         .json({ error: `Unsupported language: ${language}` });
//     }

//     // Build submissions array
//     const submissions = problem.hiddenTestCases.map((tc) => ({
//       source_code: code,
//       language_id: languageId,
//       stdin: tc.input,
//       expected_output: tc.output,
//     }));

//     // Submit to Judge0
//     const submissionResult = await submitBatch(submissions);

//     // Guard: ensure submissionResult is a valid array
//     if (!Array.isArray(submissionResult) || submissionResult.length === 0) {
//       return res
//         .status(500)
//         .json({ error: "Failed to submit to Judge0 — invalid response" });
//     }

//     // Get tokens and fetch results
//     const tokens = submissionResult.map((s) => s.token);
//     const results = await submitToken(tokens);

//     // Guard: ensure results is a valid array
//     if (!Array.isArray(results) || results.length === 0) {
//       return res
//         .status(500)
//         .json({ error: "Failed to retrieve results from Judge0" });
//     }

//     // Calculate stats
//     let passedCount = 0;
//     let runtime = 0;
//     let memory = 0;
//     let status = "accepted";
//     let errorMessage = null;

//     const formattedResults = results.map((r, idx) => {
//       const expectedOutput = problem.hiddenTestCases[idx]?.output?.trim();
//       const actualOutput = r.stdout?.trim();

//       const passed = r.status?.id === 3 && actualOutput === expectedOutput;

//       if (passed) {
//         passedCount++;
//       } else {
//         if (status === "accepted") {
//           // Only update status on first failure
//           if (r.status?.id === 4) {
//             status = "wrong";
//           } else if (r.status?.id === 5) {
//             status = "tle"; // Time Limit Exceeded
//           } else if ([6, 7, 8, 9, 10, 11, 12].includes(r.status?.id)) {
//             status = "error"; // Runtime / Compilation errors
//           } else {
//             status = "wrong";
//           }
//           errorMessage =
//             r.stderr || r.compile_output || r.status?.description || "Failed";
//         }
//       }

//       runtime += parseFloat(r.time || 0);
//       memory = Math.max(memory, r.memory || 0);

//       return {
//         input: problem.hiddenTestCases[idx]?.input,
//         expected: expectedOutput,
//         output: actualOutput || "",
//         passed,
//         status: r.status?.description || "Unknown",
//       };
//     });

//     // Save submission to DB
//     const submissionRecord = await Submission.create({
//       userId,
//       problemId,
//       code,
//       language,
//       status,
//       testCasesPassed: passedCount,
//       testCasesTotal: problem.hiddenTestCases.length,
//       runtime: parseFloat(runtime.toFixed(3)),
//       memory,
//       errorMessage,
//     });

//     // Update user record if accepted
//     const existingUser = await user.findById(userId);
//     if (!existingUser) {
//       return res.status(404).json({ error: "User not found" });
//     }

//     const today = new Date().toISOString().split("T")[0];

//     if (status === "accepted") {
//       // Add to solved problems if not already there
//       if (!existingUser.problemSolved.includes(problemId)) {
//         existingUser.problemSolved.push(problemId);
//       }

//       // Update daily activity
//       const current = existingUser.dailyActivity.get(today) || 0;
//       existingUser.dailyActivity.set(today, current + 1);
//     }

//     await existingUser.save();

//     // Send response
//     return res.status(201).json({
//       submission: submissionRecord,
//       results: formattedResults,
//       passedCount,
//       totalCount: problem.hiddenTestCases.length,
//       status,
//       message:
//         status === "accepted"
//           ? "All test cases passed!"
//           : `${passedCount}/${problem.hiddenTestCases.length} test cases passed`,
//     });
//   } catch (error) {
//     console.error("❌ submitCode error:", error);
//     return res
//       .status(500)
//       .json({ error: "Internal server error: " + error.message });
//   }
// };

import express from "express";
import Problem from "../models/problem.js";
import Submission from "../models/submission.js";
import {
  getLanguageById,
  submitBatch,
  submitToken,
} from "../utils/ProblemUtility.js";
import user from "../models/user.js";

export const runCode = async (req, res) => {
  try {
    const { id: problemId } = req.params;
    const { code, language } = req.body;

    if (!problemId || !code || !language) {
      return res.status(400).send("Some fields are missing");
    }

    const problem = await Problem.findById(problemId);
    if (!problem) return res.status(404).send("Problem not found");

    if (!problem.visibleTestCases || problem.visibleTestCases.length === 0) {
      return res
        .status(400)
        .json({ error: "No visible test cases found for this problem" });
    }

    const lang = language === "cpp" ? "c++" : language;
    const languageId = getLanguageById(lang);

    if (!languageId) {
      return res
        .status(400)
        .json({ error: `Unsupported language: ${language}` });
    }

    const submissions = problem.visibleTestCases.map((tc) => ({
      source_code: code,
      language_id: languageId,
      stdin: tc.input,
      expected_output: tc.output,
    }));

    const submissionResult = await submitBatch(submissions);

    if (!Array.isArray(submissionResult) || submissionResult.length === 0) {
      return res
        .status(500)
        .json({ error: "Failed to submit to Judge0 — invalid response" });
    }

    const tokens = submissionResult.map((s) => s.token);
    const results = await submitToken(tokens);

    if (!Array.isArray(results) || results.length === 0) {
      return res
        .status(500)
        .json({ error: "Failed to retrieve results from Judge0" });
    }

    // ✅ trim both actual and expected output before comparing
    const formattedResults = results.map((r, idx) => {
      const expectedOutput = problem.visibleTestCases[idx].output?.trim();
      const actualOutput = r.stdout?.trim() || "";

      return {
        input: problem.visibleTestCases[idx].input,
        expected: expectedOutput,
        output: actualOutput,
        passed: r.status?.id === 3 && actualOutput === expectedOutput,
      };
    });

    return res.status(201).json(formattedResults);
  } catch (error) {
    console.error("❌ runCode error:", error);
    return res
      .status(500)
      .json({ error: "Internal server error: " + error.message });
  }
};

export const submitCode = async (req, res) => {
  try {
    const userId = req.user._id;
    const { id: problemId } = req.params;
    let { code, language } = req.body;

    console.log("=== submitCode HIT ===");
    console.log("req.user:", req.user);
    console.log("req.params:", req.params);
    console.log("req.body keys:", Object.keys(req.body));
    console.log("body values:", {
      hasCode: !!code,
      codeLength: code?.length,
      language,
    });

    if (!userId || !problemId || !code || !language) {
      console.log("400 triggered — missing fields:", {
        userId: !!userId,
        problemId: !!problemId,
        code: !!code,
        language: !!language,
      });
      return res.status(400).send("Some fields are missing");
    }

    const problem = await Problem.findById(problemId);
    console.log("Problem found:", !!problem);
    console.log("Hidden test cases:", problem?.hiddenTestCases?.length);
    if (!problem) return res.status(404).send("Problem not found");

    if (!problem.hiddenTestCases || problem.hiddenTestCases.length === 0) {
      return res.status(400).json({
        error:
          "This problem has no hidden test cases configured. Please contact the admin.",
      });
    }

    language = language === "cpp" ? "c++" : language;
    const languageId = getLanguageById(language);

    if (!languageId) {
      return res
        .status(400)
        .json({ error: `Unsupported language: ${language}` });
    }

    const submissions = problem.hiddenTestCases.map((tc) => ({
      source_code: code,
      language_id: languageId,
      stdin: tc.input,
      expected_output: tc.output,
    }));

    const submissionResult = await submitBatch(submissions);

    if (!Array.isArray(submissionResult) || submissionResult.length === 0) {
      return res
        .status(500)
        .json({ error: "Failed to submit to Judge0 — invalid response" });
    }

    const tokens = submissionResult.map((s) => s.token);
    const results = await submitToken(tokens);

    if (!Array.isArray(results) || results.length === 0) {
      return res
        .status(500)
        .json({ error: "Failed to retrieve results from Judge0" });
    }

    let passedCount = 0;
    let runtime = 0;
    let memory = 0;
    let status = "accepted";
    let errorMessage = null;

    const formattedResults = results.map((r, idx) => {
      const expectedOutput = problem.hiddenTestCases[idx]?.output?.trim();
      const actualOutput = r.stdout?.trim() || "";

      const passed = r.status?.id === 3 && actualOutput === expectedOutput;

      if (passed) {
        passedCount++;
      } else {
        if (status === "accepted") {
          if (r.status?.id === 4) {
            status = "wrong";
          } else if (r.status?.id === 5) {
            status = "tle";
          } else if ([6, 7, 8, 9, 10, 11, 12].includes(r.status?.id)) {
            status = "error";
          } else {
            status = "wrong";
          }
          errorMessage =
            r.stderr || r.compile_output || r.status?.description || "Failed";
        }
      }

      runtime += parseFloat(r.time || 0);
      memory = Math.max(memory, r.memory || 0);

      return {
        input: problem.hiddenTestCases[idx]?.input,
        expected: expectedOutput,
        output: actualOutput,
        passed,
        status: r.status?.description || "Unknown",
      };
    });

    const submissionRecord = await Submission.create({
      userId,
      problemId,
      code,
      language,
      status,
      testCasesPassed: passedCount,
      testCasesTotal: problem.hiddenTestCases.length,
      runtime: parseFloat(runtime.toFixed(3)),
      memory,
      errorMessage,
    });

    const existingUser = await user.findById(userId);
    if (!existingUser) {
      return res.status(404).json({ error: "User not found" });
    }

    const today = new Date().toISOString().split("T")[0];

    if (status === "accepted") {
      if (!existingUser.problemSolved.includes(problemId)) {
        existingUser.problemSolved.push(problemId);
      }
      const current = existingUser.dailyActivity.get(today) || 0;
      existingUser.dailyActivity.set(today, current + 1);
    }

    await existingUser.save();

    return res.status(201).json({
      submission: submissionRecord,
      results: formattedResults,
      passedCount,
      totalCount: problem.hiddenTestCases.length,
      status,
      message:
        status === "accepted"
          ? "All test cases passed!"
          : `${passedCount}/${problem.hiddenTestCases.length} test cases passed`,
    });
  } catch (error) {
    console.error("❌ submitCode error:", error);
    return res
      .status(500)
      .json({ error: "Internal server error: " + error.message });
  }
};
