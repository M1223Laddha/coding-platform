import express from "express";
import {
  getLanguageById,
  submitBatch,
  submitToken,
} from "../utils/ProblemUtility.js";
import Problem from "../models/problem.js";
import user from "../models/user.js";
import submission from "../models/submission.js";
import solutionVideo from "../models/solutionVideo.js";

// own written
// export const createProblem = async (req, res) => {
//   const {
//     title,
//     description,
//     difficulty,
//     tags,
//     visibleTestCases,
//     hiddenTestCases,
//     startCode,
//     referenceSolution,
//     problemCreator,
//   } = req.body;

//   // we have to validate the above information given by the user

//   // user ne jo referenceSOlution bheja hai alag alag languages mai woh pahile sahi hai ya nhi woh dekhna padega , so how we will check them => we have the visibleTestCases for that(input+output) , so check the code on visibleTestCases
//   // input code will be given to c++ (if it is the langauge) then it will generate some output , then we will check that is this output is equal to the visbleTestCases output or not
//   // ye code run kaha pai hoga par => Judge0

//   try {
//     // if (
//     //   !title ||
//     //   !description ||
//     //   !difficulty ||
//     //   !tags ||
//     //   !visibleTestCases ||
//     //   !hiddenTestCases ||
//     //   !startCode ||
//     //   !referenceSolution
//     // ) {
//     //   res.status(400).send("All fields are required");
//     // }

//     // as our reference solution is an array so we have to iterate on it
//     // ex. => const referenceSolution = [{language:'c++',completeCode:'vjnvnnfvkjjn'},{language:'java',completeCode:'vjvqjnfjvjekfoj},{}]  like this

//     for (const element of referenceSolution) {
//       // element mai har baar ek object aayega (language , complete code)

//       const { language, completeCode } = element;

//       // language + code + input + output => this will be given to judge0

//       // in judege 0 => source_code == completeCode (our code) , language_id => har ek language ka ek number rahega ex. 30 for java , stdin => input , expected_output => output

//       const languageId = getLanguageById(language); // this will return a id for the corresponding language

//       // stdin and expectedOutput apan visibleTestCases se uthayenge

//       console.log("visible Test cases " + visibleTestCases);

//       const submissions = visibleTestCases.map((testcase) => ({
//         source_code: completeCode,
//         language_id: languageId,
//         stdin: testcase.input,
//         expected_output: testcase.output,
//       }));

//       // we have to give this to the judge0

//       const submitResult = await submitBatch(submissions);

//       // console.log(submitResult);

//       // when we give our submissions to the judge0 then it returns token ,  then we will put a request for the token and if it consist status_id : 3 then our solution is acepted

//       // abhi apan ne submission kardiya hai line no. 50 se so now we will get the token

//       const resultToken = submitResult.map((value) => value.token);
//       // firstly we will extract the status_id from the token  , it is an array

//       const testResult = await submitToken(resultToken);

//       //   console.log(testResult);

//       for (const test of testResult) {
//         if (test.status_id == 4) {
//           return res.status(400).send("Wrong Answer");
//         } else if (test.status_id == 5) {
//           return res.status(400).send("Time Limit Exceeded");
//         } else if (test.status_id == 6) {
//           return res.status(400).send("Compilation Error");
//         } else if (test.status_id > 6) {
//           return res.status(400).send("Runtime Error");
//         }

//         // if none of the above conditions get true that means our statsu_id is 3 , 1 and 2 aayega nhi kyu kui apan ne unko specifically handle kiya hai
//       }
//     }

//     // we can store it in our db

//     // Defensive: ensure middleware attached the user object
//     if (!req.user) {
//       return res.status(401).send("Unauthorized: user not found on request.");
//     }

//     const userProblem = await Problem.create({
//       ...req.body,
//       problemCreator: req.user._id,
//     });

//     res.status(201).send("Problem Saved Successfully");
//   } catch (error) {
//     res.status(400).send("Error : " + error);
//   }
// };

// export const createProblem = async (req, res) => {
//   console.log("✅ Admin access granted for:", req.user?.name);
//   console.log("Received request body:", req.body);

//   let {
//     title,
//     description,
//     difficulty,
//     tags,
//     visibleTestCases,
//     hiddenTestCases,
//     startCode,
//     referenceSolution,
//     problemCreator,
//   } = req.body;

//   try {
//     // ✅ Convert visible & hidden testcases to array if sent as string
//     if (typeof visibleTestCases === "string") {
//       visibleTestCases = JSON.parse(visibleTestCases);
//     }
//     if (typeof hiddenTestCases === "string") {
//       hiddenTestCases = JSON.parse(hiddenTestCases);
//     }

//     console.log("✅ Parsed Visible TestCases:", visibleTestCases);

//     // ✅ Validate reference solutions using Judge0
//     for (const element of referenceSolution) {
//       const { language, completeCode } = element;
//       const languageId = getLanguageById(language);

//       const submissions = visibleTestCases.map((testcase) => ({
//         source_code: completeCode,
//         language_id: languageId,
//         stdin: testcase.input,
//         expected_output: testcase.output,
//       }));

//       const submitResult = await submitBatch(submissions);
//       const resultToken = submitResult.map((value) => value.token);
//       const testResult = await submitToken(resultToken);

//       for (const test of testResult) {
//         if (test.status_id == 4) {
//           return res.status(400).send("Wrong Answer");
//         } else if (test.status_id == 5) {
//           return res.status(400).send("Time Limit Exceeded");
//         } else if (test.status_id == 6) {
//           return res.status(400).send("Compilation Error");
//         } else if (test.status_id > 6) {
//           return res.status(400).send("Runtime Error");
//         }
//       }
//     }

//     if (!req.user) {
//       return res.status(401).send("Unauthorized: user not found on request.");
//     }

//     await Problem.create({
//       ...req.body,
//       problemCreator: req.user._id,
//       visibleTestCases,
//       hiddenTestCases,
//     });

//     res.status(201).send("Problem Saved Successfully");
//   } catch (error) {
//     return res.status(400).send("Error : " + error);
//   }
// };

// 2
// export const createProblem = async (req, res) => {
//   console.log("Received request body:", req.body);

//   try {
//     // 1️⃣ Check if request body exists
//     if (!req.body || Object.keys(req.body).length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Request body is missing or invalid.",
//       });
//     }

//     // 2️⃣ Destructure problem data
//     let {
//       title,
//       description,
//       difficulty,
//       tags,
//       visibleTestCases,
//       hiddenTestCases,
//       startCode,
//       referenceSolution,
//     } = req.body;

//     // 3️⃣ Validate required fields
//     if (
//       !title ||
//       !description ||
//       !difficulty ||
//       !tags ||
//       !visibleTestCases ||
//       !hiddenTestCases ||
//       !startCode ||
//       !referenceSolution
//     ) {
//       return res
//         .status(400)
//         .json({ success: false, message: "All fields are required." });
//     }

//     // 4️⃣ Parse test cases if sent as JSON string
//     if (typeof visibleTestCases === "string")
//       visibleTestCases = JSON.parse(visibleTestCases);
//     if (typeof hiddenTestCases === "string")
//       hiddenTestCases = JSON.parse(hiddenTestCases);

//     // 5️⃣ Validate referenceSolution
//     if (!Array.isArray(referenceSolution) || referenceSolution.length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Reference solution must be a non-empty array.",
//       });
//     }

//     // 6️⃣ Validate reference solutions using Judge0
//     for (const element of referenceSolution) {
//       const { language, completeCode } = element;
//       if (!language || !completeCode) {
//         return res.status(400).json({
//           success: false,
//           message: "Each reference solution must have language and code.",
//         });
//       }

//       const languageId = getLanguageById(language);
//       if (!languageId) {
//         return res.status(400).json({
//           success: false,
//           message: `Unsupported language: ${language}`,
//         });
//       }

//       const submissions = visibleTestCases.map((testcase) => ({
//         source_code: completeCode,
//         language_id: languageId,
//         stdin: testcase.input,
//         expected_output: testcase.output,
//       }));

//       console.log("Submission sent to Judge0 :", submissions);

//       const submitResult = await submitBatch(submissions);
//       const resultToken = submitResult.map((value) => value.token);
//       const testResult = await submitToken(resultToken);

//       for (const test of testResult) {
//         if (test.status_id === 4)
//           return res.status(400).json({
//             success: false,
//             message: "Wrong Answer in reference solution.",
//           });
//         if (test.status_id === 5)
//           return res.status(400).json({
//             success: false,
//             message: "Time Limit Exceeded in reference solution.",
//           });
//         if (test.status_id === 6)
//           return res.status(400).json({
//             success: false,
//             message: "Compilation Error in reference solution.",
//           });
//         if (test.status_id > 6)
//           return res.status(400).json({
//             success: false,
//             message: "Runtime Error in reference solution.",
//           });
//       }
//     }

//     // 7️⃣ Ensure middleware attached user
//     if (!req.user) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized: user not found on request.",
//       });
//     }

//     // 8️⃣ Create the problem in DB
//     const userProblem = await Problem.create({
//       ...req.body,
//       problemCreator: req.user._id,
//       visibleTestCases,
//       hiddenTestCases,
//     });

//     // 9️⃣ Return success
//     return res.status(201).json({
//       success: true,
//       message: "Problem Saved Successfully",
//       problem: userProblem,
//     });
//   } catch (error) {
//     console.error("🔥 createProblem Error:", error);
//     return res
//       .status(500)
//       .json({ success: false, message: "Server Error: " + error.message });
//   }
// };

// ✅ Helper function to wrap reference code for execution
function wrapCodeForExecution(language, code) {
  switch (language.toLowerCase()) {
    case "c++":
    case "cpp":
      return `
#include <bits/stdc++.h>
using namespace std;

${code}

int main() {
    string input;
    getline(cin, input);
    cout << reverseString(input);
    return 0;
}
`;

    case "java":
      return `
import java.util.*;
${code}

class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.nextLine();
        System.out.print(Solution.reverseString(input));
        sc.close();
    }
}
`;

    case "javascript":
      return `
${code}
const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin });
let input = '';
rl.on('line', (line) => { input += line; rl.close(); });
rl.on('close', () => { console.log(reverseString(input.trim())); });
`;

    case "python":
      return `
${code}
if __name__ == "__main__":
    s = input().strip()
    print(reverse_string(s))
`;

    default:
      return code;
  }
}

import { runJudge0 } from "../utils/ProblemUtility.js";

export const createProblem = async (req, res) => {
  try {
    const {
      title,
      description,
      difficulty,
      tags,
      visibleTestCases,
      hiddenTestCases,
      startCode,
      referenceSolution,
    } = req.body;

    console.log("📥 Received Problem Data:", req.body);
    console.log("🟡 Validating reference solutions...");

    // Validate each reference solution using Judge0
    for (const solution of referenceSolution) {
      console.log(
        `🧩 Submitting reference solution for ${solution.language}...`
      );
      for (const testCase of visibleTestCases) {
        const { input, output: expectedOutput } = testCase;

        // Send code to Judge0 and get back result
        const result = await runJudge0(
          solution.language,
          solution.completeCode,
          input
        );

        console.log("🔹 Judge0 OUTPUT:", result.output);
        console.log("🔹 Expected OUTPUT:", expectedOutput);

        // ⚠️ FIX: Use .trim() to ignore newline and space mismatches
        if (!result.output || result.output.trim() !== expectedOutput.trim()) {
          console.log("❌ Reference solution failed for", solution.language);
          console.log("Expected:", expectedOutput);
          console.log("Got:", result.output);

          return res.status(400).json({
            success: false,
            message: "Wrong Answer in reference solution.",
          });
        }
      }
    }

    console.log("✅ Reference solutions validated successfully!");

    const problem = new Problem({
      title,
      description,
      difficulty,
      tags,
      visibleTestCases,
      hiddenTestCases,
      startCode,
      referenceSolution,
      problemCreator: req.user._id,
    });

    await problem.save();

    res.status(201).json({
      success: true,
      message: "Problem created successfully",
      problem,
    });
  } catch (error) {
    console.error("❌ Error creating problem:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Server Error",
    });
  }
};

export const updateproblem = async (req, res) => {
  //   // ek naya tab load hoga
  //   // and jiss bhi problem ko update karrahe hai apan uski saare details waha pai load hojjayegi pahile se hee (purana data load hoke aayega backend se)
  //   // then we will update the data which we want
  //   // then we will just click the button submit then all the info will be gone to the backend

  //   // apan problem ko id se identify karnege ke konse apne ko update karne hai

  const { id } = req.params;

  // frontend se aayaa hua data
  const {
    title,
    description,
    difficulty,
    tags,
    visibleTestCases,
    hiddenTestCases,
    startCode,
    referenceSolution,
    problemCreator,
  } = req.body;

  try {
    // if the id is undefined
    if (!id) {
      return res.status(400).send("Inavlid ID");
    }

    // pahile dekhlo ke ID barabar de hai ya nhi

    const DsaProblem = await Problem.findById(id);

    if (!DsaProblem) {
      return res.status(404).send("ID is not present in server");
    }

    // frontend se data aayaa hua validate karlo

    for (const element of referenceSolution) {
      // element mai har baar ek object aayega (language , complete code)

      const { language, completeCode } = element;

      // language + code + input + output => this will be given to judge0

      // in judege 0 => source_code == completeCode (our code) , language_id => har ek language ka ek number rahega ex. 30 for java , stdin => input , expected_output => output

      const languageId = getLanguageById(language); // this will return a id for the corresponding language

      // stdin and expectedOutput apan visibleTestCases se uthayenge

      // console.log("visible Test cases " + visibleTestCases);

      const submissions = visibleTestCases.map((testcase) => ({
        source_code: completeCode,
        language_id: languageId,
        stdin: testcase.input,
        expected_output: testcase.output,
      }));

      // we have to give this to the judge0

      const submitResult = await submitBatch(submissions);

      // console.log(submitResult);

      // when we give our submissions to the judge0 then it returns token ,  then we will put a request for the token and if it consist status_id : 3 then our solution is acepted

      // abhi apan ne submission kardiya hai line no. 50 se so now we will get the token

      const resultToken = submitResult.map((value) => value.token);
      // firstly we will extract the status_id from the token  , it is an array

      const testResult = await submitToken(resultToken);

      //   console.log(testResult);

      for (const test of testResult) {
        if (test.status_id == 4) {
          return res.status(400).send("Wrong Answer");
        } else if (test.status_id == 5) {
          return res.status(400).send("Time Limit Exceeded");
        } else if (test.status_id == 6) {
          return res.status(400).send("Compilation Error");
        } else if (test.status_id > 6) {
          return res.status(400).send("Runtime Error");
        }

        // if none of the above conditions get true that means our statsu_id is 3 , 1 and 2 aayega nhi kyu kui apan ne unko specifically handle kiya hai
      }
    }

    // we can store it in our db

    // Defensive: ensure middleware attached the user object
    if (!req.user) {
      return res.status(401).send("Unauthorized: user not found on request.");
    }

    const newProblem = await Problem.findByIdAndUpdate(
      id,
      { ...req.body },
      { runValidators: true, new: true }
    ); // apan  update mai 3 cheeze bhejte hai uss problem ki id , updatedInfo , apan ne jo models mai problem mai jo validation likha hai woh run hone ke liye apan runValidators use karte hai

    res.status(200).send(newProblem);
  } catch (error) {
    res.status(500).send("Error " + error);
  }
};

export const deleteProblem = async (req, res) => {
  const { id } = req.params;

  try {
    if (!id) {
      return res.status(404).send("ID is missing");
    }

    const deletedProblem = await Problem.findByIdAndDelete(id);

    if (!deletedProblem) {
      return res.status(404).send("Problem is missing");
    }

    res.status(200).send("Problem Deleted Successfully");
  } catch (error) {
    res.status(500).send("Error " + error);
  }
};

// // in this early we were sending all the details of the problem like its hiddenTestCases , its ref solutiion , who created the problem , which was not needed cuz platform like leetcode doesn't tell this to us
export const getProblemById = async (req, res) => {
  const { id } = req.params;

  try {
    if (!id) {
      return res.status(400).send("ID is missing");
    }

    // find the problemId in the database

    // we are changing here , what we have to send
    const isProblemExist = await Problem.findById(id).select(
      // "_id title description difficulty tags visibleTestCases startCode"
      "_id title description difficulty tags visibleTestCases hiddenTestCases startCode referenceSolution editorial"
    );

    if (!isProblemExist) {
      return res.status(404).send("Problem doesnt exist");
    }

    // video ka bhi bhejdo yaha se

    const videos = await solutionVideo.findOne({ problemId: id });

    if (videos) {
      const responseData = {
        ...isProblemExist.toObject(),
        secureUrl: videos.secureUrl,
        // isProblemExist.clodinaryPublicId = videos.clodinaryPublicId;
        thumbnailUrl: videos.thumbnailUrl,
        duration: videos.duration,
      };

      // if user is paid then show him the video like that also we can doo
      // isProblemExist.secureUrl = videos.secureUrl;
      // // isProblemExist.clodinaryPublicId = videos.clodinaryPublicId;
      // isProblemExist.thumbnailUrl = videos.thumbnailUrl;
      // isProblemExist.duration = videos.duration;

      return res.status(200).send(responseData);
    }

    res.status(200).send(isProblemExist);
  } catch (error) {
    res.status(500).send("Error : ", error);
  }
};

// // apan jab leetcode open karte hai tab apne ko bahut saare problems aate he niche , so ye wahi hai
export const getAllProblems = async (req, res) => {
  // we have to return all the problems which exist in our database

  // apan idhar id isliye bhej rahe hai takki jab bhi user click karega kisi bhi problem pai tab apne ko uss problem ki saari inofrmation lani padegi woh apan getProblemById
  try {
    const allProblems = await Problem.find({}).select(
      "_id title difficulty tags"
    ); // when we pass {} that means we want all the problems , this will return an array [{1st problem} , {2nd problem} , {3rd problem}..]

    // but let's say we have 1000 problems in our db , so we will fetch them then we will give it to the user , waiting time will be more that results in bad user experience

    // we will use pagination like first we will fetch 10 problems only , in bottom there will be a button -> so when the user will click on that the next 10 problems will be fetched like that
    // but how we will do this => we can use parameters like page=1&limit=10(problems to bee fetched)

    // await Problem.find().skip().limit() // kitne page skip karne hai and limit matalb ke kitne problems ko dkhanana hai , skip => when will go to 2nd page then skip first 10 problems
    // const page = 2
    // const tlimit = 10
    // const skip = (page-1)*limit => page = 2 => 1*10 => 10 skip karo

    // filter => await Problem.find({diffiuclty:'easy'})

    if (allProblems.length == 0) {
      return res.status(404).send("Problems are missing");
    }
    res.status(200).send(allProblems);
  } catch (error) {
    res.status(500).send("Error " + error);
  }
};

// // apan idhar pahile bus count laa rahe thee
// // but let's say we want to display the names of the problems that have been solved by the user
// // so apan ne user Schema mai problemSolved mai ek array hai , so apan us array mai iterate karenge and har baar apan getProblemById ko endpoint ko hit karenge
// // but lets say the user have solved 100 problems so what we will call the DB 100 times
// // 2db calls will be there => 1st to find the user and second (100times) for the problem's

// // 2nd approach => apan user ko find kare and problemSolved wale field ka populate kare iss uss problem ke saari details ek saath aayegi apne pass

export const solvedAllProblemByUser = async (req, res) => {
  // apan ne user ko define karte time he problemSolved naam ka array banaya tha so apan siirf uski length return kardenge

  try {
    // req.user mai saare user ke info hai
    // const count = req.user.problemSolved.length;

    // populate() => agar apan ne ye use kiya then isme jo bhi apan field specify karenge ye jisko ref karta rahega apne ko uski bhi info milege

    const userId = req.user._id;

    const User = await user
      .findById(userId)
      .populate({ path: "problemSolved", select: "_id title difficult tags" });

    res.status(200).send(User.problemSolved);

    // res.status(200).send(count);
  } catch (error) {
    res.status(500).send("Error " + error);
  }
};

// export const submittedProblem = async (req, res) => {
//   try {
//     const userId = req.user._id;

//     const problemId = req.params.pid;

//     const answer = await submission.find({ userId, problemId });

//     if (answer.length) {
//       res.status(200).send("No submission is present");
//     }

//     res.status(200).send(answer);
//   } catch (error) {
//     res.status(500).send("Error " + error);
//   }
// };

export const submittedProblem = async (req, res) => {
  try {
    const userId = req.user._id;
    const problemId = req.params.pid;

    const submissions = await submission
      .find({ userId, problemId })
      .sort({ createdAt: -1 });

    res.status(200).json(submissions); // return empty array if no submission found
  } catch (error) {
    res.status(500).send("Error: " + error);
  }
};

// not
// export const createProblem = async (req, res) => {
//   console.log("Received request body:", req.body); // <-- log

//   let {
//     title,
//     description,
//     difficulty,
//     tags,
//     visibleTestCases,
//     hiddenTestCases,
//     startCode,
//     referenceSolution,
//     problemCreator,
//   } = req.body;

//   try {
//     if (
//       !title ||
//       !description ||
//       !difficulty ||
//       !visibleTestCases ||
//       !Array.isArray(visibleTestCases) ||
//       visibleTestCases.length === 0
//     ) {
//       return res.status(400).json({ message: "Missing required fields" });
//     }

//     // ✅ Convert visible & hidden testcases to array if sent as string
//     if (typeof visibleTestCases === "string") {
//       visibleTestCases = JSON.parse(visibleTestCases);
//     }
//     if (typeof hiddenTestCases === "string") {
//       hiddenTestCases = JSON.parse(hiddenTestCases);
//     }

//     console.log("✅ Parsed Visible TestCases:", visibleTestCases);

//     // ✅ Validate reference solutions using Judge0
//     for (const element of referenceSolution) {
//       const { language, completeCode } = element;
//       const languageId = getLanguageById(language);

//       const submissions = visibleTestCases.map((testcase) => ({
//         source_code: completeCode,
//         language_id: languageId,
//         stdin: testcase.input,
//         expected_output: testcase.output,
//       }));

//       const submitResult = await submitBatch(submissions);
//       const resultToken = submitResult.map((value) => value.token);
//       const testResult = await submitToken(resultToken);

//       for (const test of testResult) {
//         if (test.status_id == 4) {
//           return res.status(400).send("Wrong Answer");
//         } else if (test.status_id == 5) {
//           return res.status(400).send("Time Limit Exceeded");
//         } else if (test.status_id == 6) {
//           return res.status(400).send("Compilation Error");
//         } else if (test.status_id > 6) {
//           return res.status(400).send("Runtime Error");
//         }
//       }
//     }

//     if (!req.user) {
//       return res.status(401).send("Unauthorized: user not found on request.");
//     }

//     await Problem.create({
//       ...req.body,
//       problemCreator: req.user._id,
//       visibleTestCases,
//       hiddenTestCases,
//     });

//     res.status(201).send("Problem Saved Successfully");
//   } catch (error) {
//     return res.status(400).send("Error : " + error);
//   }
// };

// export const updateproblem = async (req, res) => {
//   const { id } = req.params;

//   let {
//     title,
//     description,
//     difficulty,
//     tags,
//     visibleTestCases,
//     hiddenTestCases,
//     startCode,
//     referenceSolution,
//     problemCreator,
//   } = req.body;

//   try {
//     if (!id) return res.status(400).send("Invalid ID");

//     const DsaProblem = await Problem.findById(id);
//     if (!DsaProblem) return res.status(404).send("ID not found");

//     // ✅ Parse JSON testcases
//     if (typeof visibleTestCases === "string") {
//       visibleTestCases = JSON.parse(visibleTestCases);
//     }
//     if (typeof hiddenTestCases === "string") {
//       hiddenTestCases = JSON.parse(hiddenTestCases);
//     }

//     console.log("✅ Parsed Visible TestCases:", visibleTestCases);

//     // ✅ Validate updated reference solutions
//     for (const element of referenceSolution) {
//       const { language, completeCode } = element;
//       const languageId = getLanguageById(language);

//       const submissions = visibleTestCases.map((testcase) => ({
//         source_code: completeCode,
//         language_id: languageId,
//         stdin: testcase.input,
//         expected_output: testcase.output,
//       }));

//       const submitResult = await submitBatch(submissions);
//       const resultToken = submitResult.map((value) => value.token);
//       const testResult = await submitToken(resultToken);

//       for (const test of testResult) {
//         if (test.status_id == 4) return res.status(400).send("Wrong Answer");
//         if (test.status_id == 5)
//           return res.status(400).send("Time Limit Exceeded");
//         if (test.status_id == 6)
//           return res.status(400).send("Compilation Error");
//         if (test.status_id > 6) return res.status(400).send("Runtime Error");
//       }
//     }

//     if (!req.user) {
//       return res.status(401).send("Unauthorized: user not found.");
//     }

//     const updatedProblem = await Problem.findByIdAndUpdate(
//       id,
//       { ...req.body, visibleTestCases, hiddenTestCases },
//       { runValidators: true, new: true }
//     );

//     return res.status(200).send(updatedProblem);
//   } catch (error) {
//     return res.status(500).send("Error " + error);
//   }
// };

// export const deleteProblem = async (req, res) => {
//   const { id } = req.params;

//   try {
//     if (!id) return res.status(404).send("ID is missing");

//     const deletedProblem = await Problem.findByIdAndDelete(id);
//     if (!deletedProblem) return res.status(404).send("Problem not found");

//     res.status(200).send("Problem Deleted Successfully");
//   } catch (error) {
//     res.status(500).send("Error " + error);
//   }
// };

// export const getProblemById = async (req, res) => {
//   const { id } = req.params;

//   try {
//     if (!id) return res.status(400).send("ID is missing");

//     const problem = await Problem.findById(id).select(
//       "_id title description difficulty tags visibleTestCases hiddenTestCases startCode referenceSolution editorial"
//     );

//     if (!problem) return res.status(404).send("Problem not found");

//     const video = await solutionVideo.findOne({ problemId: id });

//     if (video) {
//       return res.status(200).send({
//         ...problem.toObject(),
//         secureUrl: video.secureUrl,
//         thumbnailUrl: video.thumbnailUrl,
//         duration: video.duration,
//       });
//     }

//     res.status(200).send(problem);
//   } catch (error) {
//     res.status(500).send("Error: " + error);
//   }
// };

// export const getAllProblems = async (req, res) => {
//   try {
//     const allProblems = await Problem.find({}).select(
//       "_id title difficulty tags"
//     );
//     if (allProblems.length === 0)
//       return res.status(404).send("No Problems Found");
//     res.status(200).send(allProblems);
//   } catch (error) {
//     res.status(500).send("Error " + error);
//   }
// };

// export const solvedAllProblemByUser = async (req, res) => {
//   try {
//     const User = await user
//       .findById(req.user._id)
//       .populate({ path: "problemSolved", select: "_id title difficulty tags" });

//     res.status(200).send(User.problemSolved);
//   } catch (error) {
//     res.status(500).send("Error " + error);
//   }
// };

// export const submittedProblem = async (req, res) => {
//   try {
//     const submissions = await submission
//       .find({ userId: req.user._id, problemId: req.params.pid })
//       .sort({ createdAt: -1 });

//     res.status(200).json(submissions);
//   } catch (error) {
//     res.status(500).send("Error: " + error);
//   }
// };
