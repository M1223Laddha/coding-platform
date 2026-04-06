// import React, { useState, useEffect, useRef } from "react";
// import {
//   Play,
//   Pause,
//   SkipForward,
//   SkipBack,
//   RotateCcw,
//   Settings,
//   Moon,
//   Sun,
//   Code2,
//   Info,
// } from "lucide-react";

// const algorithms = {
//   bubbleSort: {
//     name: "Bubble Sort",
//     category: "Sorting",
//     complexity: { time: "O(n²)", space: "O(1)" },
//     code: `function bubbleSort(arr) {
//   let n = arr.length;
//   for (let i = 0; i < n - 1; i++) {
//     for (let j = 0; j < n - i - 1; j++) {
//       if (arr[j] > arr[j + 1]) {
//         // Swap elements
//         [arr[j], arr[j + 1]] =
//           [arr[j + 1], arr[j]];
//       }
//     }
//   }
//   return arr;
// }`,
//     execute: (arr) => {
//       const steps = [];
//       const data = [...arr];
//       const n = data.length;

//       steps.push({
//         array: [...data],
//         comparing: [],
//         swapped: [],
//         sorted: [],
//         description: "Starting Bubble Sort",
//         line: 1,
//       });

//       for (let i = 0; i < n - 1; i++) {
//         for (let j = 0; j < n - i - 1; j++) {
//           steps.push({
//             array: [...data],
//             comparing: [j, j + 1],
//             swapped: [],
//             sorted: Array.from({ length: n - i }, (_, k) => n - 1 - k),
//             description: `Comparing ${data[j]} and ${data[j + 1]}`,
//             line: 4,
//           });

//           if (data[j] > data[j + 1]) {
//             [data[j], data[j + 1]] = [data[j + 1], data[j]];
//             steps.push({
//               array: [...data],
//               comparing: [],
//               swapped: [j, j + 1],
//               sorted: Array.from({ length: n - i }, (_, k) => n - 1 - k),
//               description: `Swapped ${data[j + 1]} and ${data[j]}`,
//               line: 6,
//             });
//           }
//         }
//       }

//       steps.push({
//         array: [...data],
//         comparing: [],
//         swapped: [],
//         sorted: Array.from({ length: n }, (_, i) => i),
//         description: "Array is sorted!",
//         line: 11,
//       });

//       return steps;
//     },
//   },

//   mergeSort: {
//     name: "Merge Sort",
//     category: "Sorting",
//     complexity: { time: "O(n log n)", space: "O(n)" },
//     code: `function mergeSort(arr) {
//   if (arr.length <= 1) return arr;

//   const mid = Math.floor(arr.length / 2);
//   const left = mergeSort(arr.slice(0, mid));
//   const right = mergeSort(arr.slice(mid));

//   return merge(left, right);
// }

// function merge(left, right) {
//   let result = [], i = 0, j = 0;

//   while (i < left.length && j < right.length) {
//     if (left[i] <= right[j]) {
//       result.push(left[i++]);
//     } else {
//       result.push(right[j++]);
//     }
//   }

//   return result.concat(left.slice(i))
//                 .concat(right.slice(j));
// }`,
//     execute: (arr) => {
//       const steps = [];
//       const data = [...arr];

//       const mergeSortHelper = (array, start, end, level = 0) => {
//         if (end - start <= 1) return;

//         const mid = Math.floor((start + end) / 2);

//         steps.push({
//           array: [...data],
//           comparing: [],
//           dividing: [start, mid - 1, mid, end - 1],
//           sorted: [],
//           description: `Dividing array from index ${start} to ${end - 1}`,
//           line: 4,
//         });

//         mergeSortHelper(array, start, mid, level + 1);
//         mergeSortHelper(array, mid, end, level + 1);

//         merge(array, start, mid, end);
//       };

//       const merge = (array, start, mid, end) => {
//         const left = array.slice(start, mid);
//         const right = array.slice(mid, end);
//         let i = 0,
//           j = 0,
//           k = start;

//         steps.push({
//           array: [...data],
//           comparing: [],
//           merging: Array.from({ length: end - start }, (_, idx) => start + idx),
//           sorted: [],
//           description: `Merging subarrays [${start}, ${mid - 1}] and [${mid}, ${end - 1}]`,
//           line: 11,
//         });

//         while (i < left.length && j < right.length) {
//           if (left[i] <= right[j]) {
//             array[k] = left[i];
//             data[k] = left[i];
//             i++;
//           } else {
//             array[k] = right[j];
//             data[k] = right[j];
//             j++;
//           }

//           steps.push({
//             array: [...data],
//             comparing: [k],
//             merging: [],
//             sorted: [],
//             description: `Placed ${data[k]} at position ${k}`,
//             line: 15,
//           });

//           k++;
//         }

//         while (i < left.length) {
//           array[k] = left[i];
//           data[k] = left[i];
//           i++;
//           k++;
//         }

//         while (j < right.length) {
//           array[k] = right[j];
//           data[k] = right[j];
//           j++;
//           k++;
//         }
//       };

//       mergeSortHelper(data, 0, data.length);

//       steps.push({
//         array: [...data],
//         comparing: [],
//         merging: [],
//         sorted: Array.from({ length: data.length }, (_, i) => i),
//         description: "Array is sorted!",
//         line: 23,
//       });

//       return steps;
//     },
//   },

//   quickSort: {
//     name: "Quick Sort",
//     category: "Sorting",
//     complexity: { time: "O(n log n)", space: "O(log n)" },
//     code: `function quickSort(arr, low, high) {
//   if (low < high) {
//     let pi = partition(arr, low, high);
//     quickSort(arr, low, pi - 1);
//     quickSort(arr, pi + 1, high);
//   }
// }

// function partition(arr, low, high) {
//   let pivot = arr[high];
//   let i = low - 1;

//   for (let j = low; j < high; j++) {
//     if (arr[j] < pivot) {
//       i++;
//       [arr[i], arr[j]] = [arr[j], arr[i]];
//     }
//   }
//   [arr[i + 1], arr[high]] =
//     [arr[high], arr[i + 1]];
//   return i + 1;
// }`,
//     execute: (arr) => {
//       const steps = [];
//       const data = [...arr];

//       const partition = (low, high) => {
//         const pivot = data[high];
//         let i = low - 1;

//         steps.push({
//           array: [...data],
//           pivot: [high],
//           comparing: [],
//           sorted: [],
//           description: `Pivot selected: ${pivot} at index ${high}`,
//           line: 10,
//         });

//         for (let j = low; j < high; j++) {
//           steps.push({
//             array: [...data],
//             pivot: [high],
//             comparing: [j],
//             sorted: [],
//             description: `Comparing ${data[j]} with pivot ${pivot}`,
//             line: 14,
//           });

//           if (data[j] < pivot) {
//             i++;
//             [data[i], data[j]] = [data[j], data[i]];

//             steps.push({
//               array: [...data],
//               pivot: [high],
//               comparing: [],
//               swapped: [i, j],
//               sorted: [],
//               description: `Swapped ${data[i]} and ${data[j]}`,
//               line: 16,
//             });
//           }
//         }

//         [data[i + 1], data[high]] = [data[high], data[i + 1]];

//         steps.push({
//           array: [...data],
//           pivot: [i + 1],
//           comparing: [],
//           sorted: [i + 1],
//           description: `Pivot ${pivot} placed at correct position ${i + 1}`,
//           line: 19,
//         });

//         return i + 1;
//       };

//       const quickSortHelper = (low, high) => {
//         if (low < high) {
//           const pi = partition(low, high);
//           quickSortHelper(low, pi - 1);
//           quickSortHelper(pi + 1, high);
//         }
//       };

//       quickSortHelper(0, data.length - 1);

//       steps.push({
//         array: [...data],
//         pivot: [],
//         comparing: [],
//         sorted: Array.from({ length: data.length }, (_, i) => i),
//         description: "Array is sorted!",
//         line: 22,
//       });

//       return steps;
//     },
//   },

//   // SEARCHING ALGORITHMS
//   binarySearch: {
//     name: "Binary Search",
//     category: "Searching",
//     complexity: { time: "O(log n)", space: "O(1)" },
//     code: `function binarySearch(arr, target) {
//   let left = 0;
//   let right = arr.length - 1;

//   while (left <= right) {
//     let mid = Math.floor((left + right) / 2);

//     if (arr[mid] === target) {
//       return mid; // Found!
//     } else if (arr[mid] < target) {
//       left = mid + 1;
//     } else {
//       right = mid - 1;
//     }
//   }
//   return -1; // Not found
// }`,
//     execute: (arr, target) => {
//       const steps = [];
//       const data = [...arr].sort((a, b) => a - b);
//       let left = 0;
//       let right = data.length - 1;

//       steps.push({
//         array: [...data],
//         searching: [],
//         found: [],
//         range: [left, right],
//         description: `Searching for ${target} in sorted array`,
//         line: 1,
//       });

//       while (left <= right) {
//         const mid = Math.floor((left + right) / 2);

//         steps.push({
//           array: [...data],
//           searching: [mid],
//           found: [],
//           range: [left, right],
//           description: `Checking middle element: ${data[mid]} at index ${mid}`,
//           line: 6,
//         });

//         if (data[mid] === target) {
//           steps.push({
//             array: [...data],
//             searching: [],
//             found: [mid],
//             range: [],
//             description: `Found ${target} at index ${mid}!`,
//             line: 9,
//           });
//           return steps;
//         } else if (data[mid] < target) {
//           left = mid + 1;
//           steps.push({
//             array: [...data],
//             searching: [],
//             found: [],
//             range: [left, right],
//             description: `${data[mid]} < ${target}, searching right half`,
//             line: 11,
//           });
//         } else {
//           right = mid - 1;
//           steps.push({
//             array: [...data],
//             searching: [],
//             found: [],
//             range: [left, right],
//             description: `${data[mid]} > ${target}, searching left half`,
//             line: 13,
//           });
//         }
//       }

//       steps.push({
//         array: [...data],
//         searching: [],
//         found: [],
//         range: [],
//         description: `${target} not found in array`,
//         line: 16,
//       });

//       return steps;
//     },
//   },

//   linearSearch: {
//     name: "Linear Search",
//     category: "Searching",
//     complexity: { time: "O(n)", space: "O(1)" },
//     code: `function linearSearch(arr, target) {
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === target) {
//       return i; // Found!
//     }
//   }
//   return -1; // Not found
// }`,
//     execute: (arr, target) => {
//       const steps = [];
//       const data = [...arr];

//       steps.push({
//         array: [...data],
//         searching: [],
//         found: [],
//         description: `Searching for ${target}`,
//         line: 1,
//       });

//       for (let i = 0; i < data.length; i++) {
//         steps.push({
//           array: [...data],
//           searching: [i],
//           found: [],
//           description: `Checking element at index ${i}: ${data[i]}`,
//           line: 3,
//         });

//         if (data[i] === target) {
//           steps.push({
//             array: [...data],
//             searching: [],
//             found: [i],
//             description: `Found ${target} at index ${i}!`,
//             line: 4,
//           });
//           return steps;
//         }
//       }

//       steps.push({
//         array: [...data],
//         searching: [],
//         found: [],
//         description: `${target} not found in array`,
//         line: 7,
//       });

//       return steps;
//     },
//   },

//   // GRAPH ALGORITHMS
//   bfs: {
//     name: "Breadth-First Search",
//     category: "Graph",
//     complexity: { time: "O(V + E)", space: "O(V)" },
//     code: `function BFS(graph, start) {
//   let visited = new Set();
//   let queue = [start];
//   let result = [];

//   visited.add(start);

//   while (queue.length > 0) {
//     let node = queue.shift();
//     result.push(node);

//     for (let neighbor of graph[node]) {
//       if (!visited.has(neighbor)) {
//         visited.add(neighbor);
//         queue.push(neighbor);
//       }
//     }
//   }
//   return result;
// }`,
//     execute: (graph, start) => {
//       const steps = [];
//       const visited = new Set();
//       const queue = [start];

//       visited.add(start);

//       steps.push({
//         graph,
//         visited: [start],
//         queue: [start],
//         current: [],
//         description: `Starting BFS from node ${start}`,
//         line: 1,
//       });

//       while (queue.length > 0) {
//         const node = queue.shift();

//         steps.push({
//           graph,
//           visited: Array.from(visited),
//           queue: [...queue],
//           current: [node],
//           description: `Visiting node ${node}`,
//           line: 9,
//         });

//         for (const neighbor of graph[node]) {
//           if (!visited.has(neighbor)) {
//             visited.add(neighbor);
//             queue.push(neighbor);

//             steps.push({
//               graph,
//               visited: Array.from(visited),
//               queue: [...queue],
//               current: [node],
//               exploring: [neighbor],
//               description: `Found unvisited neighbor ${neighbor}, adding to queue`,
//               line: 14,
//             });
//           }
//         }
//       }

//       steps.push({
//         graph,
//         visited: Array.from(visited),
//         queue: [],
//         current: [],
//         description: "BFS traversal complete!",
//         line: 19,
//       });

//       return steps;
//     },
//   },

//   dfs: {
//     name: "Depth-First Search",
//     category: "Graph",
//     complexity: { time: "O(V + E)", space: "O(V)" },
//     code: `function DFS(graph, start, visited = new Set()) {
//   visited.add(start);
//   console.log(start);

//   for (let neighbor of graph[start]) {
//     if (!visited.has(neighbor)) {
//       DFS(graph, neighbor, visited);
//     }
//   }
//   return visited;
// }`,
//     execute: (graph, start) => {
//       const steps = [];
//       const visited = new Set();

//       const dfsHelper = (node, parent = null) => {
//         visited.add(node);

//         steps.push({
//           graph,
//           visited: Array.from(visited),
//           stack: [node],
//           current: [node],
//           parent: parent !== null ? [parent] : [],
//           description: `Visiting node ${node}${parent !== null ? ` from ${parent}` : ""}`,
//           line: 2,
//         });

//         for (const neighbor of graph[node]) {
//           if (!visited.has(neighbor)) {
//             steps.push({
//               graph,
//               visited: Array.from(visited),
//               stack: [node, neighbor],
//               current: [node],
//               exploring: [neighbor],
//               description: `Exploring neighbor ${neighbor} of node ${node}`,
//               line: 6,
//             });

//             dfsHelper(neighbor, node);
//           }
//         }

//         steps.push({
//           graph,
//           visited: Array.from(visited),
//           stack: [],
//           current: [node],
//           description: `Backtracking from node ${node}`,
//           line: 9,
//         });
//       };

//       steps.push({
//         graph,
//         visited: [],
//         stack: [],
//         current: [],
//         description: `Starting DFS from node ${start}`,
//         line: 1,
//       });

//       dfsHelper(start);

//       steps.push({
//         graph,
//         visited: Array.from(visited),
//         stack: [],
//         current: [],
//         description: "DFS traversal complete!",
//         line: 10,
//       });

//       return steps;
//     },
//   },
// };

// // Main App Component
// export default function DSAVisualizer() {
//   const [darkMode, setDarkMode] = useState(true);
//   const [selectedAlgorithm, setSelectedAlgorithm] = useState("bubbleSort");
//   const [inputData, setInputData] = useState("5,2,8,1,9,3");
//   const [searchTarget, setSearchTarget] = useState("8");
//   const [steps, setSteps] = useState([]);
//   const [currentStep, setCurrentStep] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [speed, setSpeed] = useState(500);
//   const [showCode, setShowCode] = useState(true);
//   const [showExplanation, setShowExplanation] = useState(true);
//   const intervalRef = useRef(null);

//   const algorithm = algorithms[selectedAlgorithm];
//   const currentStepData = steps[currentStep] || null;

//   useEffect(() => {
//     return () => {
//       if (intervalRef.current) clearInterval(intervalRef.current);
//     };
//   }, []);

//   useEffect(() => {
//     if (isPlaying && currentStep < steps.length - 1) {
//       intervalRef.current = setInterval(() => {
//         setCurrentStep((prev) => {
//           if (prev >= steps.length - 1) {
//             setIsPlaying(false);
//             return prev;
//           }
//           return prev + 1;
//         });
//       }, speed);
//     } else {
//       if (intervalRef.current) {
//         clearInterval(intervalRef.current);
//         intervalRef.current = null;
//       }
//     }

//     return () => {
//       if (intervalRef.current) clearInterval(intervalRef.current);
//     };
//   }, [isPlaying, currentStep, steps.length, speed]);

//   const handleVisualize = () => {
//     const algo = algorithms[selectedAlgorithm];
//     let generatedSteps = [];

//     if (algo.category === "Searching") {
//       const arr = inputData
//         .split(",")
//         .map((n) => parseInt(n.trim()))
//         .filter((n) => !isNaN(n));
//       const target = parseInt(searchTarget);
//       generatedSteps = algo.execute(arr, target);
//     } else if (algo.category === "Graph") {
//       // Sample graph for demonstration
//       const graph = {
//         0: [1, 2],
//         1: [0, 3, 4],
//         2: [0, 5],
//         3: [1],
//         4: [1, 5],
//         5: [2, 4],
//       };
//       generatedSteps = algo.execute(graph, 0);
//     } else {
//       const arr = inputData
//         .split(",")
//         .map((n) => parseInt(n.trim()))
//         .filter((n) => !isNaN(n));
//       generatedSteps = algo.execute(arr);
//     }

//     setSteps(generatedSteps);
//     setCurrentStep(0);
//     setIsPlaying(false);
//   };

//   const handlePlayPause = () => {
//     if (currentStep >= steps.length - 1) {
//       setCurrentStep(0);
//     }
//     setIsPlaying(!isPlaying);
//   };

//   const handleNext = () => {
//     if (currentStep < steps.length - 1) {
//       setCurrentStep(currentStep + 1);
//     }
//   };

//   const handlePrevious = () => {
//     if (currentStep > 0) {
//       setCurrentStep(currentStep - 1);
//     }
//   };

//   const handleReset = () => {
//     setCurrentStep(0);
//     setIsPlaying(false);
//   };

//   return (
//     <div
//       className={`min-h-screen ${darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}
//     >
//       {/* Header */}
//       <header className={`${darkMode ? "bg-gray-800" : "bg-white"} shadow-lg`}>
//         <div className="max-w-7xl mx-auto px-4 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3">
//               <Code2 className="w-8 h-8 text-blue-500" />
//               <h1 className="text-2xl font-bold">DSA Visualizer</h1>
//             </div>

//             <div className="flex items-center gap-4">
//               <select
//                 value={selectedAlgorithm}
//                 onChange={(e) => setSelectedAlgorithm(e.target.value)}
//                 className={`px-4 py-2 rounded-lg border ${
//                   darkMode
//                     ? "bg-gray-700 border-gray-600"
//                     : "bg-white border-gray-300"
//                 }`}
//               >
//                 <optgroup label="Sorting">
//                   <option value="bubbleSort">Bubble Sort</option>
//                   <option value="mergeSort">Merge Sort</option>
//                   <option value="quickSort">Quick Sort</option>
//                 </optgroup>
//                 <optgroup label="Searching">
//                   <option value="binarySearch">Binary Search</option>
//                   <option value="linearSearch">Linear Search</option>
//                 </optgroup>
//                 <optgroup label="Graph">
//                   <option value="bfs">BFS</option>
//                   <option value="dfs">DFS</option>
//                 </optgroup>
//               </select>

//               <button
//                 onClick={() => setShowCode(!showCode)}
//                 className={`p-2 rounded-lg ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-200 hover:bg-gray-300"}`}
//                 title="Toggle Code"
//               >
//                 <Code2 className="w-5 h-5" />
//               </button>

//               <button
//                 onClick={() => setShowExplanation(!showExplanation)}
//                 className={`p-2 rounded-lg ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-200 hover:bg-gray-300"}`}
//                 title="Toggle Explanation"
//               >
//                 <Info className="w-5 h-5" />
//               </button>

//               <button
//                 onClick={() => setDarkMode(!darkMode)}
//                 className={`p-2 rounded-lg ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-200 hover:bg-gray-300"}`}
//               >
//                 {darkMode ? (
//                   <Sun className="w-5 h-5" />
//                 ) : (
//                   <Moon className="w-5 h-5" />
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       </header>

//       <div className="max-w-7xl mx-auto px-4 py-6">
//         {/* Input Section */}
//         <div
//           className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-lg shadow-lg p-6 mb-6`}
//         >
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <div>
//               <label className="block text-sm font-medium mb-2">
//                 {algorithm.category === "Graph"
//                   ? "Graph Mode (Fixed Demo)"
//                   : "Input Array"}
//               </label>
//               <input
//                 type="text"
//                 value={inputData}
//                 onChange={(e) => setInputData(e.target.value)}
//                 disabled={algorithm.category === "Graph"}
//                 placeholder="e.g., 5,2,8,1,9,3"
//                 className={`w-full px-4 py-2 rounded-lg border ${
//                   darkMode
//                     ? "bg-gray-700 border-gray-600"
//                     : "bg-gray-50 border-gray-300"
//                 } ${algorithm.category === "Graph" ? "opacity-50 cursor-not-allowed" : ""}`}
//               />
//             </div>

//             {algorithm.category === "Searching" && (
//               <div>
//                 <label className="block text-sm font-medium mb-2">
//                   Search Target
//                 </label>
//                 <input
//                   type="text"
//                   value={searchTarget}
//                   onChange={(e) => setSearchTarget(e.target.value)}
//                   placeholder="e.g., 8"
//                   className={`w-full px-4 py-2 rounded-lg border ${
//                     darkMode
//                       ? "bg-gray-700 border-gray-600"
//                       : "bg-gray-50 border-gray-300"
//                   }`}
//                 />
//               </div>
//             )}

//             <div className="flex items-end">
//               <button
//                 onClick={handleVisualize}
//                 className="w-full px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition"
//               >
//                 Visualize
//               </button>
//             </div>
//           </div>

//           <div className="mt-4 flex items-center gap-2 text-sm">
//             <span className="font-medium">Complexity:</span>
//             <span
//               className={`px-2 py-1 rounded ${darkMode ? "bg-gray-700" : "bg-gray-100"}`}
//             >
//               Time: {algorithm.complexity.time}
//             </span>
//             <span
//               className={`px-2 py-1 rounded ${darkMode ? "bg-gray-700" : "bg-gray-100"}`}
//             >
//               Space: {algorithm.complexity.space}
//             </span>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           {/* Visualization Panel */}
//           <div
//             className={`lg:col-span-2 ${darkMode ? "bg-gray-800" : "bg-white"} rounded-lg shadow-lg p-6`}
//           >
//             <h2 className="text-xl font-bold mb-4">
//               {algorithm.name} Visualization
//             </h2>

//             <div className="min-h-[400px] flex items-center justify-center">
//               {currentStepData ? (
//                 algorithm.category === "Graph" ? (
//                   <GraphVisualizer step={currentStepData} darkMode={darkMode} />
//                 ) : (
//                   <ArrayVisualizer step={currentStepData} darkMode={darkMode} />
//                 )
//               ) : (
//                 <div className="text-center text-gray-500">
//                   <p className="text-lg mb-2">
//                     Enter data and click "Visualize" to start
//                   </p>
//                   <p className="text-sm">
//                     Supported: Comma-separated numbers (e.g., 5,2,8,1,9,3)
//                   </p>
//                 </div>
//               )}
//             </div>

//             {/* Controls */}
//             {steps.length > 0 && (
//               <div className="mt-6 space-y-4">
//                 <div className="flex items-center justify-center gap-3">
//                   <button
//                     onClick={handleReset}
//                     className={`p-3 rounded-lg ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-200 hover:bg-gray-300"}`}
//                     title="Reset"
//                   >
//                     <RotateCcw className="w-5 h-5" />
//                   </button>

//                   <button
//                     onClick={handlePrevious}
//                     disabled={currentStep === 0}
//                     className={`p-3 rounded-lg ${
//                       currentStep === 0
//                         ? "opacity-50 cursor-not-allowed"
//                         : darkMode
//                           ? "bg-gray-700 hover:bg-gray-600"
//                           : "bg-gray-200 hover:bg-gray-300"
//                     }`}
//                     title="Previous Step"
//                   >
//                     <SkipBack className="w-5 h-5" />
//                   </button>

//                   <button
//                     onClick={handlePlayPause}
//                     className="p-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
//                     title={isPlaying ? "Pause" : "Play"}
//                   >
//                     {isPlaying ? (
//                       <Pause className="w-6 h-6" />
//                     ) : (
//                       <Play className="w-6 h-6" />
//                     )}
//                   </button>

//                   <button
//                     onClick={handleNext}
//                     disabled={currentStep >= steps.length - 1}
//                     className={`p-3 rounded-lg ${
//                       currentStep >= steps.length - 1
//                         ? "opacity-50 cursor-not-allowed"
//                         : darkMode
//                           ? "bg-gray-700 hover:bg-gray-600"
//                           : "bg-gray-200 hover:bg-gray-300"
//                     }`}
//                     title="Next Step"
//                   >
//                     <SkipForward className="w-5 h-5" />
//                   </button>

//                   <button
//                     className={`p-3 rounded-lg ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-200 hover:bg-gray-300"}`}
//                     title="Settings"
//                   >
//                     <Settings className="w-5 h-5" />
//                   </button>
//                 </div>

//                 <div className="space-y-2">
//                   <div className="flex items-center justify-between text-sm">
//                     <span>Speed: {speed}ms</span>
//                     <span className="text-gray-500">
//                       Step {currentStep + 1} / {steps.length}
//                     </span>
//                   </div>
//                   <input
//                     type="range"
//                     min="100"
//                     max="2000"
//                     step="100"
//                     value={speed}
//                     onChange={(e) => setSpeed(parseInt(e.target.value))}
//                     className="w-full"
//                   />
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Side Panels */}
//           <div className="space-y-6">
//             {/* Code Panel */}
//             {showCode && (
//               <div
//                 className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-lg shadow-lg p-6`}
//               >
//                 <h3 className="text-lg font-bold mb-4">Code</h3>
//                 <pre
//                   className={`text-sm overflow-x-auto p-4 rounded ${darkMode ? "bg-gray-900" : "bg-gray-100"}`}
//                 >
//                   <code className="text-green-400">{algorithm.code}</code>
//                 </pre>
//               </div>
//             )}

//             {/* Explanation Panel */}
//             {showExplanation && currentStepData && (
//               <div
//                 className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-lg shadow-lg p-6`}
//               >
//                 <h3 className="text-lg font-bold mb-4">Explanation</h3>
//                 <p
//                   className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-700"}`}
//                 >
//                   {currentStepData.description}
//                 </p>
//                 {currentStepData.line && (
//                   <p className="text-xs text-blue-500 mt-2">
//                     Line: {currentStepData.line}
//                   </p>
//                 )}
//               </div>
//             )}

//             {/* Legend */}
//             {steps.length > 0 && (
//               <div
//                 className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-lg shadow-lg p-6`}
//               >
//                 <h3 className="text-lg font-bold mb-4">Legend</h3>
//                 <div className="space-y-2 text-sm">
//                   {algorithm.category === "Graph" ? (
//                     <>
//                       <div className="flex items-center gap-2">
//                         <div className="w-4 h-4 rounded-full bg-blue-500"></div>
//                         <span>Current Node</span>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <div className="w-4 h-4 rounded-full bg-green-500"></div>
//                         <span>Visited</span>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
//                         <span>Exploring</span>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <div className="w-4 h-4 rounded-full bg-gray-500"></div>
//                         <span>Unvisited</span>
//                       </div>
//                     </>
//                   ) : (
//                     <>
//                       <div className="flex items-center gap-2">
//                         <div className="w-4 h-4 bg-blue-500"></div>
//                         <span>Comparing</span>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <div className="w-4 h-4 bg-red-500"></div>
//                         <span>Swapping</span>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <div className="w-4 h-4 bg-green-500"></div>
//                         <span>Sorted/Found</span>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <div className="w-4 h-4 bg-yellow-500"></div>
//                         <span>Pivot/Range</span>
//                       </div>
//                     </>
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Array Visualizer Component
// function ArrayVisualizer({ step, darkMode }) {
//   if (!step || !step.array || step.array.length === 0) {
//     return (
//       <div className="text-center text-gray-500">No data to visualize</div>
//     );
//   }

//   const maxValue = Math.max(...step.array);

//   return (
//     <div className="w-full">
//       <div className="flex items-end justify-center gap-2 h-80">
//         {step.array.map((value, index) => {
//           let bgColor = darkMode ? "bg-gray-600" : "bg-gray-300";

//           if (step.comparing && step.comparing.includes(index)) {
//             bgColor = "bg-blue-500";
//           } else if (step.swapped && step.swapped.includes(index)) {
//             bgColor = "bg-red-500";
//           } else if (step.sorted && step.sorted.includes(index)) {
//             bgColor = "bg-green-500";
//           } else if (step.found && step.found.includes(index)) {
//             bgColor = "bg-green-500";
//           } else if (step.searching && step.searching.includes(index)) {
//             bgColor = "bg-blue-500";
//           } else if (step.pivot && step.pivot.includes(index)) {
//             bgColor = "bg-yellow-500";
//           } else if (step.dividing && step.dividing.includes(index)) {
//             bgColor = "bg-purple-500";
//           } else if (step.merging && step.merging.includes(index)) {
//             bgColor = "bg-orange-500";
//           } else if (
//             step.range &&
//             index >= step.range[0] &&
//             index <= step.range[1]
//           ) {
//             bgColor = "bg-yellow-500 opacity-50";
//           }

//           const height = (value / maxValue) * 100;

//           return (
//             <div key={index} className="flex flex-col items-center gap-1">
//               <div
//                 className={`${bgColor} transition-all duration-300 rounded-t flex items-end justify-center text-white text-xs font-bold pb-1`}
//                 style={{
//                   height: `${height * 2.5}px`,
//                   minHeight: "30px",
//                   width: "40px",
//                 }}
//               >
//                 {value}
//               </div>
//               <div className="text-xs text-gray-500">{index}</div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// // Graph Visualizer Component
// function GraphVisualizer({ step, darkMode }) {
//   const graph = step.graph;
//   const nodes = Object.keys(graph).map(Number);

//   // Simple circular layout
//   const nodePositions = {};
//   const centerX = 250;
//   const centerY = 200;
//   const radius = 120;

//   nodes.forEach((node, index) => {
//     const angle = (index / nodes.length) * 2 * Math.PI - Math.PI / 2;
//     nodePositions[node] = {
//       x: centerX + radius * Math.cos(angle),
//       y: centerY + radius * Math.sin(angle),
//     };
//   });

//   return (
//     <svg width="500" height="400" className="mx-auto">
//       {/* Draw edges */}
//       {nodes.map((node) =>
//         graph[node].map((neighbor) => {
//           if (node < neighbor) {
//             // Draw each edge only once
//             const pos1 = nodePositions[node];
//             const pos2 = nodePositions[neighbor];

//             return (
//               <line
//                 key={`${node}-${neighbor}`}
//                 x1={pos1.x}
//                 y1={pos1.y}
//                 x2={pos2.x}
//                 y2={pos2.y}
//                 stroke={darkMode ? "#4B5563" : "#D1D5DB"}
//                 strokeWidth="2"
//               />
//             );
//           }
//           return null;
//         }),
//       )}

//       {/* Draw nodes */}
//       {nodes.map((node) => {
//         const pos = nodePositions[node];
//         let fillColor = darkMode ? "#6B7280" : "#9CA3AF";

//         if (step.current && step.current.includes(node)) {
//           fillColor = "#3B82F6"; // blue
//         } else if (step.visited && step.visited.includes(node)) {
//           fillColor = "#10B981"; // green
//         } else if (step.exploring && step.exploring.includes(node)) {
//           fillColor = "#F59E0B"; // yellow
//         }

//         return (
//           <g key={node}>
//             <circle
//               cx={pos.x}
//               cy={pos.y}
//               r="25"
//               fill={fillColor}
//               stroke={darkMode ? "#1F2937" : "#FFFFFF"}
//               strokeWidth="3"
//             />
//             <text
//               x={pos.x}
//               y={pos.y}
//               textAnchor="middle"
//               dominantBaseline="middle"
//               className="text-white font-bold text-lg"
//               fill="white"
//             >
//               {node}
//             </text>
//           </g>
//         );
//       })}

//       {/* Queue/Stack display */}
//       {step.queue && step.queue.length > 0 && (
//         <g>
//           <text
//             x="10"
//             y="30"
//             className="text-sm font-medium"
//             fill={darkMode ? "#E5E7EB" : "#374151"}
//           >
//             Queue: [{step.queue.join(", ")}]
//           </text>
//         </g>
//       )}

//       {step.stack && step.stack.length > 0 && (
//         <g>
//           <text
//             x="10"
//             y="30"
//             className="text-sm font-medium"
//             fill={darkMode ? "#E5E7EB" : "#374151"}
//           >
//             Stack: [{step.stack.join(", ")}]
//           </text>
//         </g>
//       )}
//     </svg>
//   );
// }

import React, { useState, useEffect, useRef } from "react";
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  RotateCcw,
  Settings,
  Code2,
  Info,
  Network,
  Terminal,
  Database,
  ChevronDown,
  Activity,
  Cpu,
  Layers,
  Maximize2,
  Share2,
  Grid3X3,
  Shuffle,
  Zap,
  SkipBackIcon,
  FastForward,
} from "lucide-react";

// ─── Algorithm Definitions (full logic from doc6) ────────────────────────────

const algorithms = {
  bubbleSort: {
    name: "Bubble Sort",
    category: "Sorting",
    complexity: { time: "O(n²)", space: "O(1)" },
    code: [
      { n: 1, t: "function bubbleSort(arr) {" },
      { n: 2, t: "  let n = arr.length;" },
      { n: 3, t: "  for (let i = 0; i < n - 1; i++) {" },
      { n: 4, t: "    for (let j = 0; j < n-i-1; j++) {" },
      { n: 5, t: "      if (arr[j] > arr[j + 1]) {" },
      { n: 6, t: "        [arr[j], arr[j+1]] =" },
      { n: 7, t: "          [arr[j+1], arr[j]];" },
      { n: 8, t: "      }" },
      { n: 9, t: "    }" },
      { n: 10, t: "  }" },
      { n: 11, t: "  return arr;" },
      { n: 12, t: "}" },
    ],
    execute: (arr) => {
      const steps = [];
      const data = [...arr];
      const n = data.length;
      steps.push({
        array: [...data],
        comparing: [],
        swapped: [],
        sorted: [],
        description: "Starting Bubble Sort",
        line: 1,
      });
      for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
          steps.push({
            array: [...data],
            comparing: [j, j + 1],
            swapped: [],
            sorted: Array.from({ length: n - i }, (_, k) => n - 1 - k),
            description: `Comparing ${data[j]} and ${data[j + 1]}`,
            line: 4,
          });
          if (data[j] > data[j + 1]) {
            [data[j], data[j + 1]] = [data[j + 1], data[j]];
            steps.push({
              array: [...data],
              comparing: [],
              swapped: [j, j + 1],
              sorted: Array.from({ length: n - i }, (_, k) => n - 1 - k),
              description: `Swapped ${data[j + 1]} and ${data[j]}`,
              line: 6,
            });
          }
        }
      }
      steps.push({
        array: [...data],
        comparing: [],
        swapped: [],
        sorted: Array.from({ length: n }, (_, i) => i),
        description: "Array is sorted!",
        line: 11,
      });
      return steps;
    },
  },
  mergeSort: {
    name: "Merge Sort",
    category: "Sorting",
    complexity: { time: "O(n log n)", space: "O(n)" },
    code: [
      { n: 1, t: "function mergeSort(arr) {" },
      { n: 2, t: "  if (arr.length <= 1) return arr;" },
      { n: 3, t: "  const mid = Math.floor(arr.length/2);" },
      { n: 4, t: "  const left = mergeSort(arr.slice(0,mid));" },
      { n: 5, t: "  const right = mergeSort(arr.slice(mid));" },
      { n: 6, t: "  return merge(left, right);" },
      { n: 7, t: "}" },
      { n: 8, t: "" },
      { n: 9, t: "function merge(left, right) {" },
      { n: 10, t: "  let result=[], i=0, j=0;" },
      { n: 11, t: "  while (i<left.length && j<right.length) {" },
      { n: 12, t: "    if (left[i]<=right[j]) result.push(left[i++]);" },
      { n: 13, t: "    else result.push(right[j++]);" },
      { n: 14, t: "  }" },
      {
        n: 15,
        t: "  return result.concat(left.slice(i)).concat(right.slice(j));",
      },
      { n: 16, t: "}" },
    ],
    execute: (arr) => {
      const steps = [];
      const data = [...arr];
      const mergeFn = (array, start, mid, end) => {
        const left = array.slice(start, mid);
        const right = array.slice(mid, end);
        let i = 0,
          j = 0,
          k = start;
        steps.push({
          array: [...data],
          comparing: [],
          merging: Array.from({ length: end - start }, (_, x) => start + x),
          sorted: [],
          description: `Merging [${start},${mid - 1}] and [${mid},${end - 1}]`,
          line: 11,
        });
        while (i < left.length && j < right.length) {
          if (left[i] <= right[j]) {
            array[k] = left[i];
            data[k] = left[i];
            i++;
          } else {
            array[k] = right[j];
            data[k] = right[j];
            j++;
          }
          steps.push({
            array: [...data],
            comparing: [k],
            merging: [],
            sorted: [],
            description: `Placed ${data[k]} at position ${k}`,
            line: 12,
          });
          k++;
        }
        while (i < left.length) {
          array[k] = left[i];
          data[k] = left[i];
          i++;
          k++;
        }
        while (j < right.length) {
          array[k] = right[j];
          data[k] = right[j];
          j++;
          k++;
        }
      };
      const helper = (array, start, end) => {
        if (end - start <= 1) return;
        const mid = Math.floor((start + end) / 2);
        steps.push({
          array: [...data],
          comparing: [],
          dividing: [start, mid - 1, mid, end - 1],
          sorted: [],
          description: `Dividing from ${start} to ${end - 1}`,
          line: 3,
        });
        helper(array, start, mid);
        helper(array, mid, end);
        mergeFn(array, start, mid, end);
      };
      helper(data, 0, data.length);
      steps.push({
        array: [...data],
        comparing: [],
        merging: [],
        sorted: Array.from({ length: data.length }, (_, i) => i),
        description: "Array is sorted!",
        line: 15,
      });
      return steps;
    },
  },
  quickSort: {
    name: "Quick Sort",
    category: "Sorting",
    complexity: { time: "O(n log n)", space: "O(log n)" },
    code: [
      { n: 1, t: "function quickSort(arr, low, high) {" },
      { n: 2, t: "  if (low < high) {" },
      { n: 3, t: "    let pi = partition(arr, low, high);" },
      { n: 4, t: "    quickSort(arr, low, pi-1);" },
      { n: 5, t: "    quickSort(arr, pi+1, high);" },
      { n: 6, t: "  }" },
      { n: 7, t: "}" },
      { n: 8, t: "" },
      { n: 9, t: "function partition(arr, low, high) {" },
      { n: 10, t: "  let pivot = arr[high];" },
      { n: 11, t: "  let i = low - 1;" },
      { n: 12, t: "  for (let j=low; j<high; j++) {" },
      { n: 13, t: "    if (arr[j] < pivot) {" },
      { n: 14, t: "      i++; [arr[i],arr[j]]=[arr[j],arr[i]];" },
      { n: 15, t: "    }" },
      { n: 16, t: "  }" },
      { n: 17, t: "  [arr[i+1],arr[high]]=[arr[high],arr[i+1]];" },
      { n: 18, t: "  return i+1;" },
      { n: 19, t: "}" },
    ],
    execute: (arr) => {
      const steps = [];
      const data = [...arr];
      const partition = (low, high) => {
        const pivot = data[high];
        let i = low - 1;
        steps.push({
          array: [...data],
          pivot: [high],
          comparing: [],
          sorted: [],
          description: `Pivot: ${pivot} at index ${high}`,
          line: 10,
        });
        for (let j = low; j < high; j++) {
          steps.push({
            array: [...data],
            pivot: [high],
            comparing: [j],
            sorted: [],
            description: `Comparing ${data[j]} with pivot ${pivot}`,
            line: 13,
          });
          if (data[j] < pivot) {
            i++;
            [data[i], data[j]] = [data[j], data[i]];
            steps.push({
              array: [...data],
              pivot: [high],
              comparing: [],
              swapped: [i, j],
              sorted: [],
              description: `Swapped ${data[i]} and ${data[j]}`,
              line: 14,
            });
          }
        }
        [data[i + 1], data[high]] = [data[high], data[i + 1]];
        steps.push({
          array: [...data],
          pivot: [i + 1],
          comparing: [],
          sorted: [i + 1],
          description: `Pivot ${pivot} placed at ${i + 1}`,
          line: 17,
        });
        return i + 1;
      };
      const qs = (low, high) => {
        if (low < high) {
          const pi = partition(low, high);
          qs(low, pi - 1);
          qs(pi + 1, high);
        }
      };
      qs(0, data.length - 1);
      steps.push({
        array: [...data],
        pivot: [],
        comparing: [],
        sorted: Array.from({ length: data.length }, (_, i) => i),
        description: "Array is sorted!",
        line: 18,
      });
      return steps;
    },
  },
  binarySearch: {
    name: "Binary Search",
    category: "Searching",
    complexity: { time: "O(log n)", space: "O(1)" },
    code: [
      { n: 1, t: "function binarySearch(arr, target) {" },
      { n: 2, t: "  let left=0, right=arr.length-1;" },
      { n: 3, t: "  while (left <= right) {" },
      { n: 4, t: "    let mid = Math.floor((left+right)/2);" },
      { n: 5, t: "    if (arr[mid] === target) return mid;" },
      { n: 6, t: "    else if (arr[mid] < target) left = mid+1;" },
      { n: 7, t: "    else right = mid-1;" },
      { n: 8, t: "  }" },
      { n: 9, t: "  return -1;" },
      { n: 10, t: "}" },
    ],
    execute: (arr, target) => {
      const steps = [];
      const data = [...arr].sort((a, b) => a - b);
      let left = 0,
        right = data.length - 1;
      steps.push({
        array: [...data],
        searching: [],
        found: [],
        range: [left, right],
        description: `Searching for ${target}`,
        line: 1,
      });
      while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        steps.push({
          array: [...data],
          searching: [mid],
          found: [],
          range: [left, right],
          description: `Mid: ${data[mid]} at ${mid}`,
          line: 4,
        });
        if (data[mid] === target) {
          steps.push({
            array: [...data],
            searching: [],
            found: [mid],
            range: [],
            description: `Found ${target} at index ${mid}!`,
            line: 5,
          });
          return steps;
        } else if (data[mid] < target) {
          left = mid + 1;
          steps.push({
            array: [...data],
            searching: [],
            found: [],
            range: [left, right],
            description: `${data[mid]} < ${target}, search right`,
            line: 6,
          });
        } else {
          right = mid - 1;
          steps.push({
            array: [...data],
            searching: [],
            found: [],
            range: [left, right],
            description: `${data[mid]} > ${target}, search left`,
            line: 7,
          });
        }
      }
      steps.push({
        array: [...data],
        searching: [],
        found: [],
        range: [],
        description: `${target} not found`,
        line: 9,
      });
      return steps;
    },
  },
  linearSearch: {
    name: "Linear Search",
    category: "Searching",
    complexity: { time: "O(n)", space: "O(1)" },
    code: [
      { n: 1, t: "function linearSearch(arr, target) {" },
      { n: 2, t: "  for (let i=0; i<arr.length; i++) {" },
      { n: 3, t: "    if (arr[i] === target) {" },
      { n: 4, t: "      return i;" },
      { n: 5, t: "    }" },
      { n: 6, t: "  }" },
      { n: 7, t: "  return -1;" },
      { n: 8, t: "}" },
    ],
    execute: (arr, target) => {
      const steps = [];
      const data = [...arr];
      steps.push({
        array: [...data],
        searching: [],
        found: [],
        description: `Searching for ${target}`,
        line: 1,
      });
      for (let i = 0; i < data.length; i++) {
        steps.push({
          array: [...data],
          searching: [i],
          found: [],
          description: `Checking index ${i}: ${data[i]}`,
          line: 3,
        });
        if (data[i] === target) {
          steps.push({
            array: [...data],
            searching: [],
            found: [i],
            description: `Found ${target} at index ${i}!`,
            line: 4,
          });
          return steps;
        }
      }
      steps.push({
        array: [...data],
        searching: [],
        found: [],
        description: `${target} not found`,
        line: 7,
      });
      return steps;
    },
  },
  bfs: {
    name: "Breadth-First Search",
    category: "Graph",
    complexity: { time: "O(V + E)", space: "O(V)" },
    code: [
      { n: 1, t: "function BFS(graph, start) {" },
      { n: 2, t: "  let visited = new Set();" },
      { n: 3, t: "  let queue = [start];" },
      { n: 4, t: "  visited.add(start);" },
      { n: 5, t: "  while (queue.length > 0) {" },
      { n: 6, t: "    let node = queue.shift();" },
      { n: 7, t: "    result.push(node);" },
      { n: 8, t: "    for (let nb of graph[node]) {" },
      { n: 9, t: "      if (!visited.has(nb)) {" },
      { n: 10, t: "        visited.add(nb);" },
      { n: 11, t: "        queue.push(nb);" },
      { n: 12, t: "      }" },
      { n: 13, t: "    }" },
      { n: 14, t: "  }" },
      { n: 15, t: "  return result;" },
      { n: 16, t: "}" },
    ],
    execute: (graph, start) => {
      const steps = [];
      const visited = new Set();
      const queue = [start];
      visited.add(start);
      steps.push({
        graph,
        visited: [start],
        queue: [start],
        current: [],
        description: `Starting BFS from node ${start}`,
        line: 1,
      });
      while (queue.length > 0) {
        const node = queue.shift();
        steps.push({
          graph,
          visited: Array.from(visited),
          queue: [...queue],
          current: [node],
          description: `Visiting node ${node}`,
          line: 6,
        });
        for (const nb of graph[node]) {
          if (!visited.has(nb)) {
            visited.add(nb);
            queue.push(nb);
            steps.push({
              graph,
              visited: Array.from(visited),
              queue: [...queue],
              current: [node],
              exploring: [nb],
              description: `Found unvisited ${nb}, adding to queue`,
              line: 10,
            });
          }
        }
      }
      steps.push({
        graph,
        visited: Array.from(visited),
        queue: [],
        current: [],
        description: "BFS complete!",
        line: 15,
      });
      return steps;
    },
  },
  dfs: {
    name: "Depth-First Search",
    category: "Graph",
    complexity: { time: "O(V + E)", space: "O(V)" },
    code: [
      { n: 1, t: "function DFS(graph, start, visited=new Set()) {" },
      { n: 2, t: "  visited.add(start);" },
      { n: 3, t: "  console.log(start);" },
      { n: 4, t: "  for (let nb of graph[start]) {" },
      { n: 5, t: "    if (!visited.has(nb)) {" },
      { n: 6, t: "      DFS(graph, nb, visited);" },
      { n: 7, t: "    }" },
      { n: 8, t: "  }" },
      { n: 9, t: "  return visited;" },
      { n: 10, t: "}" },
    ],
    execute: (graph, start) => {
      const steps = [];
      const visited = new Set();
      const helper = (node, parent = null) => {
        visited.add(node);
        steps.push({
          graph,
          visited: Array.from(visited),
          stack: [node],
          current: [node],
          parent: parent !== null ? [parent] : [],
          description: `Visiting ${node}${parent !== null ? ` from ${parent}` : ""}`,
          line: 2,
        });
        for (const nb of graph[node]) {
          if (!visited.has(nb)) {
            steps.push({
              graph,
              visited: Array.from(visited),
              stack: [node, nb],
              current: [node],
              exploring: [nb],
              description: `Exploring neighbor ${nb} of ${node}`,
              line: 5,
            });
            helper(nb, node);
          }
        }
        steps.push({
          graph,
          visited: Array.from(visited),
          stack: [],
          current: [node],
          description: `Backtracking from ${node}`,
          line: 9,
        });
      };
      steps.push({
        graph,
        visited: [],
        stack: [],
        current: [],
        description: `Starting DFS from node ${start}`,
        line: 1,
      });
      helper(start);
      steps.push({
        graph,
        visited: Array.from(visited),
        stack: [],
        current: [],
        description: "DFS complete!",
        line: 9,
      });
      return steps;
    },
  },
};

const SAMPLE_GRAPH = {
  0: [1, 2],
  1: [0, 3, 4],
  2: [0, 5],
  3: [1],
  4: [1, 5],
  5: [2, 4],
};

// ─── Array Visualizer ────────────────────────────────────────────────────────

function ArrayVisualizer({ step }) {
  if (!step?.array?.length)
    return (
      <div style={{ textAlign: "center", color: "#475569", padding: "2rem" }}>
        <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>⌗</div>
        <p
          style={{
            fontFamily: "'Share Tech Mono',monospace",
            fontSize: "0.85rem",
          }}
        >
          // enter data and click visualize
        </p>
      </div>
    );

  const maxVal = Math.max(...step.array);

  const getColor = (index) => {
    if (step.comparing?.includes(index))
      return { bar: "#3b82f6", glow: "rgba(59,130,246,0.5)" };
    if (step.swapped?.includes(index))
      return { bar: "#ea2a33", glow: "rgba(234,42,51,0.6)" };
    if (step.sorted?.includes(index))
      return { bar: "#22c55e", glow: "rgba(34,197,94,0.4)" };
    if (step.found?.includes(index))
      return { bar: "#22c55e", glow: "rgba(34,197,94,0.5)" };
    if (step.searching?.includes(index))
      return { bar: "#3b82f6", glow: "rgba(59,130,246,0.5)" };
    if (step.pivot?.includes(index))
      return { bar: "#f59e0b", glow: "rgba(245,158,11,0.5)" };
    if (step.dividing?.includes(index))
      return { bar: "#a855f7", glow: "rgba(168,85,247,0.5)" };
    if (step.merging?.includes(index))
      return { bar: "#f97316", glow: "rgba(249,115,22,0.5)" };
    if (step.range && index >= step.range[0] && index <= step.range[1])
      return { bar: "#ca8a04", glow: "rgba(202,138,4,0.3)" };
    return { bar: "#1e293b", glow: "transparent" };
  };

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: "6px",
          height: "280px",
        }}
      >
        {step.array.map((val, idx) => {
          const { bar, glow } = getColor(idx);
          const h = Math.max((val / maxVal) * 240, 28);
          return (
            <div
              key={idx}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <div
                style={{
                  width: "38px",
                  height: `${h}px`,
                  background: `linear-gradient(180deg, ${bar}, ${bar}cc)`,
                  boxShadow: `0 0 12px ${glow}`,
                  borderRadius: "3px 3px 0 0",
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "center",
                  paddingTop: "4px",
                  transition: "all 0.25s ease",
                  position: "relative",
                  fontSize: "0.7rem",
                  fontWeight: "700",
                  color: "rgba(255,255,255,0.9)",
                  fontFamily: "'Share Tech Mono',monospace",
                }}
              >
                {val}
              </div>
              <div
                style={{
                  fontSize: "0.65rem",
                  color: "#334155",
                  fontFamily: "'Share Tech Mono',monospace",
                }}
              >
                {idx}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Graph Visualizer ────────────────────────────────────────────────────────

function GraphVisualizer({ step }) {
  const graph = step?.graph || SAMPLE_GRAPH;
  const nodes = Object.keys(graph).map(Number);
  const cx = 250,
    cy = 195,
    r = 130;
  const pos = {};
  nodes.forEach((n, i) => {
    const a = (i / nodes.length) * 2 * Math.PI - Math.PI / 2;
    pos[n] = { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });

  const getNodeStyle = (n) => {
    if (step?.current?.includes(n))
      return { fill: "#ea2a33", shadow: "0 0 22px rgba(234,42,51,0.7)" };
    if (step?.exploring?.includes(n))
      return { fill: "#f59e0b", shadow: "0 0 16px rgba(245,158,11,0.6)" };
    if (step?.visited?.includes(n))
      return { fill: "#22c55e", shadow: "0 0 14px rgba(34,197,94,0.5)" };
    return { fill: "#1e293b", shadow: "none" };
  };

  return (
    <svg
      width="500"
      height="390"
      style={{ display: "block", margin: "0 auto", overflow: "visible" }}
    >
      <defs>
        <filter id="glow-red">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {nodes.map((n) =>
        graph[n].map(
          (nb) =>
            n < nb && (
              <line
                key={`${n}-${nb}`}
                x1={pos[n].x}
                y1={pos[n].y}
                x2={pos[nb].x}
                y2={pos[nb].y}
                stroke="#1e293b"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            ),
        ),
      )}

      {step?.current &&
        step.current.length > 0 &&
        nodes.map(
          (n) =>
            step?.current?.includes(n) &&
            graph[n].map((nb) => (
              <line
                key={`active-${n}-${nb}`}
                x1={pos[n].x}
                y1={pos[n].y}
                x2={pos[nb].x}
                y2={pos[nb].y}
                stroke="#ea2a33"
                strokeWidth="2"
                strokeOpacity="0.4"
              />
            )),
        )}

      {nodes.map((n) => {
        const { fill, shadow } = getNodeStyle(n);
        return (
          <g key={n}>
            <circle
              cx={pos[n].x}
              cy={pos[n].y}
              r="26"
              fill={fill}
              stroke={fill === "#1e293b" ? "#334155" : "rgba(255,255,255,0.15)"}
              strokeWidth="2"
              style={{
                filter: shadow !== "none" ? "url(#glow-red)" : "none",
                transition: "fill 0.3s",
              }}
            />
            <text
              x={pos[n].x}
              y={pos[n].y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="white"
              fontSize="13"
              fontWeight="700"
              fontFamily="'Share Tech Mono',monospace"
            >
              {n.toString().padStart(2, "0")}
            </text>
          </g>
        );
      })}

      {step?.queue?.length > 0 && (
        <text
          x="10"
          y="25"
          fill="#94a3b8"
          fontSize="11"
          fontFamily="'Share Tech Mono',monospace"
        >
          Queue: [{step.queue.join(", ")}]
        </text>
      )}
      {step?.stack?.length > 0 && (
        <text
          x="10"
          y="25"
          fill="#94a3b8"
          fontSize="11"
          fontFamily="'Share Tech Mono',monospace"
        >
          Stack: [{step.stack.join(", ")}]
        </text>
      )}
    </svg>
  );
}

// ─── Code Terminal Sidebar ────────────────────────────────────────────────────

function CodeTerminal({ algo, activeLine, step }) {
  return (
    <aside
      style={{
        width: "320px",
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        background: "#111115",
        borderRight: "1px solid rgba(255,255,255,0.05)",
        height: "100%",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "1rem",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          background: "#15151a",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Terminal size={14} color="#64748b" />
          <span
            style={{
              fontFamily: "'Share Tech Mono',monospace",
              fontSize: "0.7rem",
              color: "#64748b",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Execution Context
          </span>
        </div>
        <span
          style={{
            fontFamily: "'Share Tech Mono',monospace",
            fontSize: "0.62rem",
            padding: "2px 8px",
            background: "#1e1b4b",
            color: "#93c5fd",
            border: "1px solid rgba(59,130,246,0.2)",
            borderRadius: "3px",
          }}
        >
          {algo.name.replace(" ", "_")}.js
        </span>
      </div>

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "1rem",
          fontFamily: "'Share Tech Mono',monospace",
          fontSize: "0.78rem",
          background: "#0f1115",
        }}
      >
        {algo.code.map((line, i) => {
          const isActive = line.n === activeLine;
          return (
            <div
              key={i}
              style={{
                display: "flex",
                gap: "1rem",
                alignItems: "flex-start",
                background: isActive ? "rgba(234,42,51,0.08)" : "transparent",
                marginLeft: isActive ? "-1rem" : "0",
                marginRight: isActive ? "-1rem" : "0",
                paddingLeft: isActive ? "1rem" : "0",
                paddingRight: isActive ? "1rem" : "0",
                paddingTop: "2px",
                paddingBottom: "2px",
                borderLeft: isActive
                  ? "2px solid #ea2a33"
                  : "2px solid transparent",
                transition: "all 0.2s",
              }}
            >
              <span
                style={{
                  width: "20px",
                  textAlign: "right",
                  color: isActive ? "#ea2a33" : "#334155",
                  fontSize: "0.7rem",
                  flexShrink: 0,
                  paddingTop: "1px",
                }}
              >
                {line.n}
              </span>
              <pre
                style={{
                  margin: 0,
                  color: isActive ? "#fff" : "rgba(148,163,184,0.5)",
                  fontWeight: isActive ? "700" : "400",
                  fontSize: "0.78rem",
                  whiteSpace: "pre",
                  transition: "color 0.2s",
                }}
              >
                {line.t}
              </pre>
            </div>
          );
        })}
      </div>

      {/* Memory State Panel */}
      <div
        style={{
          height: "160px",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          background: "#0d0d10",
          padding: "1rem",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            marginBottom: "0.75rem",
          }}
        >
          <Database size={11} color="#64748b" />
          <span
            style={{
              fontFamily: "'Share Tech Mono',monospace",
              fontSize: "0.65rem",
              color: "#475569",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            Memory State
          </span>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "6px",
          }}
        >
          {step ? (
            <>
              <div
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "4px",
                  padding: "8px 10px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Share Tech Mono',monospace",
                    fontSize: "0.68rem",
                    color: "#93c5fd",
                  }}
                >
                  step
                </span>
                <span
                  style={{
                    fontFamily: "'Share Tech Mono',monospace",
                    fontSize: "0.68rem",
                    color: "#ea2a33",
                    background: "rgba(234,42,51,0.1)",
                    padding: "1px 6px",
                    borderRadius: "2px",
                  }}
                >
                  {step.line ?? "—"}
                </span>
              </div>
              <div
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "4px",
                  padding: "8px 10px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Share Tech Mono',monospace",
                    fontSize: "0.68rem",
                    color: "#93c5fd",
                  }}
                >
                  cmp
                </span>
                <span
                  style={{
                    fontFamily: "'Share Tech Mono',monospace",
                    fontSize: "0.68rem",
                    color: "#fff",
                  }}
                >
                  {step.comparing?.length
                    ? `[${step.comparing.join(",")}]`
                    : step.searching?.length
                      ? `[${step.searching}]`
                      : "—"}
                </span>
              </div>
              <div
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "4px",
                  padding: "8px 10px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gridColumn: "span 2",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Share Tech Mono',monospace",
                    fontSize: "0.68rem",
                    color: "#93c5fd",
                  }}
                >
                  status
                </span>
                <span
                  style={{
                    fontFamily: "'Share Tech Mono',monospace",
                    fontSize: "0.68rem",
                    color:
                      step.sorted?.length &&
                      step.array &&
                      step.sorted.length === step.array.length
                        ? "#22c55e"
                        : step.found?.length
                          ? "#22c55e"
                          : "#f59e0b",
                  }}
                >
                  {step.sorted?.length &&
                  step.array &&
                  step.sorted.length === step.array.length
                    ? "SORTED"
                    : step.found?.length
                      ? "FOUND"
                      : "RUNNING"}
                </span>
              </div>
            </>
          ) : (
            <div
              style={{
                gridColumn: "span 2",
                color: "#334155",
                fontFamily: "'Share Tech Mono',monospace",
                fontSize: "0.7rem",
                textAlign: "center",
                paddingTop: "0.5rem",
              }}
            >
              // idle
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

// ─── Right Sidebar ────────────────────────────────────────────────────────────

function RightSidebar({
  algo,
  inputData,
  setInputData,
  searchTarget,
  setSearchTarget,
  onVisualize,
  showCode,
  setShowCode,
  showExplanation,
  setShowExplanation,
}) {
  return (
    <aside
      style={{
        width: "280px",
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        background: "#111115",
        borderLeft: "1px solid rgba(255,255,255,0.05)",
        height: "100%",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "1rem 1.25rem",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "4px",
          }}
        >
          <Code2 size={14} color="#ea2a33" />
          <span
            style={{ fontWeight: "700", color: "#fff", fontSize: "0.9rem" }}
          >
            Data Input
          </span>
        </div>
        <p style={{ fontSize: "0.75rem", color: "#475569" }}>
          Configure algorithm parameters
        </p>
      </div>

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "1.25rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}
      >
        {/* Input */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <label
            style={{
              fontFamily: "'Share Tech Mono',monospace",
              fontSize: "0.65rem",
              color: "#475569",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              display: "flex",
              alignItems: "center",
              gap: "5px",
            }}
          >
            <Maximize2 size={11} />{" "}
            {algo.category === "Graph" ? "Graph (fixed demo)" : "Array Input"}
          </label>
          <input
            type="text"
            value={inputData}
            onChange={(e) => setInputData(e.target.value)}
            disabled={algo.category === "Graph"}
            placeholder="e.g. 5,2,8,1,9,3"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "#fff",
              borderRadius: "6px",
              padding: "9px 12px",
              fontSize: "0.85rem",
              fontFamily: "'Share Tech Mono',monospace",
              outline: "none",
              width: "100%",
              opacity: algo.category === "Graph" ? 0.4 : 1,
              transition: "border-color 0.2s",
            }}
          />
          {algo.category === "Searching" && (
            <>
              <label
                style={{
                  fontFamily: "'Share Tech Mono',monospace",
                  fontSize: "0.65rem",
                  color: "#475569",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                Search Target
              </label>
              <input
                type="text"
                value={searchTarget}
                onChange={(e) => setSearchTarget(e.target.value)}
                placeholder="e.g. 8"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "#fff",
                  borderRadius: "6px",
                  padding: "9px 12px",
                  fontSize: "0.85rem",
                  fontFamily: "'Share Tech Mono',monospace",
                  outline: "none",
                  width: "100%",
                }}
              />
            </>
          )}
        </div>

        {/* Complexity badges */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <label
            style={{
              fontFamily: "'Share Tech Mono',monospace",
              fontSize: "0.65rem",
              color: "#475569",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              display: "flex",
              alignItems: "center",
              gap: "5px",
            }}
          >
            <Zap size={11} /> Complexity
          </label>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            <span
              style={{
                fontFamily: "'Share Tech Mono',monospace",
                fontSize: "0.72rem",
                padding: "4px 10px",
                background: "rgba(234,42,51,0.1)",
                border: "1px solid rgba(234,42,51,0.25)",
                color: "#f87171",
                borderRadius: "3px",
              }}
            >
              Time: {algo.complexity.time}
            </span>
            <span
              style={{
                fontFamily: "'Share Tech Mono',monospace",
                fontSize: "0.72rem",
                padding: "4px 10px",
                background: "rgba(99,102,241,0.1)",
                border: "1px solid rgba(99,102,241,0.25)",
                color: "#a5b4fc",
                borderRadius: "3px",
              }}
            >
              Space: {algo.complexity.space}
            </span>
          </div>
        </div>

        {/* Presets */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <label
            style={{
              fontFamily: "'Share Tech Mono',monospace",
              fontSize: "0.65rem",
              color: "#475569",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              display: "flex",
              alignItems: "center",
              gap: "5px",
            }}
          >
            <Layers size={11} /> Presets
          </label>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "8px",
            }}
          >
            {[
              [
                "Random",
                () =>
                  setInputData(
                    Array.from(
                      { length: 8 },
                      () => Math.floor(Math.random() * 90) + 10,
                    ).join(","),
                  ),
              ],
              ["Sorted", () => setInputData("1,2,3,4,5,6,7,8")],
              ["Reverse", () => setInputData("9,8,7,6,5,4,3,2")],
              ["Repeat", () => setInputData("5,3,5,1,3,8,1,9")],
            ].map(([label, fn]) => (
              <button
                key={label}
                onClick={fn}
                style={{
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid rgba(255,255,255,0.06)",
                  background: "rgba(255,255,255,0.02)",
                  color: "#64748b",
                  fontSize: "0.78rem",
                  fontFamily: "'Share Tech Mono',monospace",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  textAlign: "center",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = "rgba(234,42,51,0.4)";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                  e.currentTarget.style.color = "#64748b";
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Display toggles */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            paddingTop: "0.75rem",
            borderTop: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <label
            style={{
              fontFamily: "'Share Tech Mono',monospace",
              fontSize: "0.65rem",
              color: "#475569",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              display: "flex",
              alignItems: "center",
              gap: "5px",
            }}
          >
            <Settings size={11} /> Display
          </label>
          {[
            ["Show Code Panel", showCode, setShowCode],
            ["Show Step Info", showExplanation, setShowExplanation],
          ].map(([label, val, setter]) => (
            <div
              key={label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                cursor: "pointer",
              }}
              onClick={() => setter(!val)}
            >
              <span style={{ fontSize: "0.83rem", color: "#94a3b8" }}>
                {label}
              </span>
              <div
                style={{
                  width: "40px",
                  height: "22px",
                  background: val ? "#ea2a33" : "#1e293b",
                  borderRadius: "999px",
                  position: "relative",
                  transition: "background 0.2s",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "3px",
                    left: val ? "19px" : "3px",
                    width: "16px",
                    height: "16px",
                    background: "#fff",
                    borderRadius: "50%",
                    transition: "left 0.2s",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.4)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          padding: "1.25rem",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          background:
            "linear-gradient(to top, rgba(234,42,51,0.05), transparent)",
        }}
      >
        <button
          onClick={onVisualize}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            background: "#ea2a33",
            border: "none",
            color: "#fff",
            fontFamily: "'Share Tech Mono',monospace",
            fontWeight: "700",
            fontSize: "0.85rem",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            cursor: "pointer",
            boxShadow: "0 0 20px rgba(234,42,51,0.3)",
            transition: "all 0.2s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = "#c9222a";
            e.currentTarget.style.boxShadow = "0 0 30px rgba(234,42,51,0.5)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = "#ea2a33";
            e.currentTarget.style.boxShadow = "0 0 20px rgba(234,42,51,0.3)";
          }}
        >
          <Activity size={16} /> Visualize
        </button>
      </div>
    </aside>
  );
}

// ─── Legend ───────────────────────────────────────────────────────────────────

function Legend({ category }) {
  const items =
    category === "Graph"
      ? [
          ["#ea2a33", "Current"],
          ["#22c55e", "Visited"],
          ["#f59e0b", "Exploring"],
          ["#1e293b", "Unvisited"],
        ]
      : [
          ["#3b82f6", "Comparing"],
          ["#ea2a33", "Swapping"],
          ["#22c55e", "Sorted/Found"],
          ["#f59e0b", "Pivot/Range"],
          ["#a855f7", "Dividing"],
          ["#f97316", "Merging"],
        ];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
      {items.map(([color, label]) => (
        <div
          key={label}
          style={{ display: "flex", alignItems: "center", gap: "5px" }}
        >
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "2px",
              background: color,
              boxShadow: `0 0 6px ${color}`,
            }}
          />
          <span
            style={{
              fontFamily: "'Share Tech Mono',monospace",
              fontSize: "0.68rem",
              color: "#64748b",
            }}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────────

export default function DSAVisualizer() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("bubbleSort");
  const [inputData, setInputData] = useState("5,2,8,1,9,3");
  const [searchTarget, setSearchTarget] = useState("8");
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(500);
  const [showCode, setShowCode] = useState(true);
  const [showExplanation, setShowExplanation] = useState(true);
  const intervalRef = useRef(null);

  const algo = algorithms[selectedAlgorithm];
  const stepData = steps[currentStep] || null;

  useEffect(() => () => clearInterval(intervalRef.current), []);

  useEffect(() => {
    if (isPlaying && currentStep < steps.length - 1) {
      intervalRef.current = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, speed);
    } else {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, currentStep, steps.length, speed]);

  const handleVisualize = () => {
    let gen = [];
    if (algo.category === "Graph") gen = algo.execute(SAMPLE_GRAPH, 0);
    else if (algo.category === "Searching") {
      const arr = inputData
        .split(",")
        .map((n) => parseInt(n.trim()))
        .filter((n) => !isNaN(n));
      gen = algo.execute(arr, parseInt(searchTarget));
    } else {
      const arr = inputData
        .split(",")
        .map((n) => parseInt(n.trim()))
        .filter((n) => !isNaN(n));
      gen = algo.execute(arr);
    }
    setSteps(gen);
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    if (currentStep >= steps.length - 1) setCurrentStep(0);
    setIsPlaying((p) => !p);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        background: "#0f1115",
        color: "#e2e8f0",
        fontFamily: "'Rajdhani',sans-serif",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin:0; padding:0; }
        ::-webkit-scrollbar { width:4px; } ::-webkit-scrollbar-track { background:#0f1115; } ::-webkit-scrollbar-thumb { background:#1e293b; border-radius:2px; }
        input[type=range] { accent-color:#ea2a33; }
        select option { background:#1e293b; }
      `}</style>

      {/* ── Navbar ── */}
      <nav
        style={{
          height: "56px",
          background: "rgba(15,17,21,0.95)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 1.5rem",
          flexShrink: 0,
          zIndex: 50,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              background: "#ea2a33",
              borderRadius: "5px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 15px rgba(234,42,51,0.5)",
            }}
          >
            <Network size={18} color="#fff" />
          </div>
          <span
            style={{
              fontFamily: "'Share Tech Mono',monospace",
              fontSize: "1rem",
              fontWeight: "700",
              letterSpacing: "0.15em",
              color: "#fff",
              textTransform: "uppercase",
            }}
          >
            DSA <span style={{ color: "#ea2a33" }}>//</span> VISUALIZER
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          {/* Algorithm selector */}
          <div style={{ position: "relative" }}>
            <select
              value={selectedAlgorithm}
              onChange={(e) => {
                setSelectedAlgorithm(e.target.value);
                setSteps([]);
                setCurrentStep(0);
                setIsPlaying(false);
              }}
              style={{
                appearance: "none",
                background: "rgba(30,27,75,0.5)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#fff",
                padding: "6px 36px 6px 12px",
                borderRadius: "6px",
                fontSize: "0.85rem",
                fontFamily: "'Share Tech Mono',monospace",
                outline: "none",
                cursor: "pointer",
              }}
            >
              <optgroup label="── Sorting">
                <option value="bubbleSort">Bubble Sort</option>
                <option value="mergeSort">Merge Sort</option>
                <option value="quickSort">Quick Sort</option>
              </optgroup>
              <optgroup label="── Searching">
                <option value="binarySearch">Binary Search</option>
                <option value="linearSearch">Linear Search</option>
              </optgroup>
              <optgroup label="── Graph">
                <option value="bfs">BFS</option>
                <option value="dfs">DFS</option>
              </optgroup>
            </select>
            <ChevronDown
              size={14}
              color="#64748b"
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                pointerEvents: "none",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "5px 12px",
              borderRadius: "6px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.06)",
              fontSize: "0.72rem",
              color: "#94a3b8",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: steps.length > 0 ? "#22c55e" : "#ea2a33",
                boxShadow:
                  steps.length > 0
                    ? "0 0 8px rgba(34,197,94,0.6)"
                    : "0 0 8px rgba(234,42,51,0.5)",
                animation: "pulse 2s infinite",
              }}
            />
            {steps.length > 0 ? "Running" : "Idle"}
          </div>
        </div>
      </nav>

      {/* ── Main Layout ── */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* Code Terminal (left sidebar) */}
        {showCode && (
          <CodeTerminal
            algo={algo}
            activeLine={stepData?.line}
            step={stepData}
          />
        )}

        {/* Center Visualization */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Grid Background */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.03,
              pointerEvents: "none",
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          {/* Ambient glow */}
          <div
            style={{
              position: "absolute",
              top: "20%",
              left: "25%",
              width: "400px",
              height: "400px",
              background: "rgba(30,27,75,0.15)",
              borderRadius: "50%",
              filter: "blur(100px)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "20%",
              right: "25%",
              width: "300px",
              height: "300px",
              background: "rgba(234,42,51,0.07)",
              borderRadius: "50%",
              filter: "blur(80px)",
              pointerEvents: "none",
            }}
          />

          {/* Complexity overlay */}
          <div
            style={{
              position: "absolute",
              top: "1rem",
              left: "1rem",
              display: "flex",
              gap: "0.75rem",
              zIndex: 10,
            }}
          >
            <div
              style={{
                background: "rgba(15,17,21,0.85)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.07)",
                padding: "10px 16px",
                borderRadius: "8px",
                minWidth: "130px",
              }}
            >
              <div
                style={{
                  fontFamily: "'Share Tech Mono',monospace",
                  fontSize: "0.6rem",
                  color: "#475569",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: "4px",
                }}
              >
                Time Complexity
              </div>
              <div
                style={{
                  fontFamily: "'Share Tech Mono',monospace",
                  fontSize: "1.1rem",
                  fontWeight: "700",
                  color: "#fff",
                }}
              >
                {algo.complexity.time}
              </div>
            </div>
            <div
              style={{
                background: "rgba(15,17,21,0.85)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.07)",
                padding: "10px 16px",
                borderRadius: "8px",
                minWidth: "130px",
              }}
            >
              <div
                style={{
                  fontFamily: "'Share Tech Mono',monospace",
                  fontSize: "0.6rem",
                  color: "#475569",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: "4px",
                }}
              >
                Space Complexity
              </div>
              <div
                style={{
                  fontFamily: "'Share Tech Mono',monospace",
                  fontSize: "1.1rem",
                  fontWeight: "700",
                  color: "#fff",
                }}
              >
                {algo.complexity.space}
              </div>
            </div>
          </div>

          {/* Visualization area */}
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              zIndex: 1,
              padding: "5rem 2rem 7rem",
            }}
          >
            {stepData ? (
              algo.category === "Graph" ? (
                <GraphVisualizer step={stepData} />
              ) : (
                <ArrayVisualizer step={stepData} />
              )
            ) : (
              <div style={{ textAlign: "center", color: "#334155" }}>
                <div
                  style={{
                    fontFamily: "'Share Tech Mono',monospace",
                    fontSize: "3rem",
                    marginBottom: "0.75rem",
                    opacity: 0.3,
                  }}
                >
                  ⌗
                </div>
                <p
                  style={{
                    fontFamily: "'Share Tech Mono',monospace",
                    fontSize: "0.85rem",
                    marginBottom: "0.25rem",
                  }}
                >
                  // no data to visualize
                </p>
                <p style={{ fontSize: "0.75rem", color: "#1e293b" }}>
                  enter array values and click Visualize →
                </p>
              </div>
            )}
          </div>

          {/* Step explanation strip */}
          {showExplanation && stepData && (
            <div
              style={{
                position: "absolute",
                bottom: "86px",
                left: "1rem",
                right: "1rem",
                zIndex: 20,
                background: "rgba(15,17,21,0.9)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "6px",
                padding: "10px 16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: "'Share Tech Mono',monospace",
                  fontSize: "0.78rem",
                  color: "#94a3b8",
                }}
              >
                <span style={{ color: "#ea2a33" }}>// </span>
                {stepData.description}
              </span>
              <Legend category={algo.category} />
            </div>
          )}

          {/* ── Floating Controls Bar ── */}
          {steps.length > 0 && (
            <div
              style={{
                position: "absolute",
                bottom: "1rem",
                left: "50%",
                transform: "translateX(-50%)",
                width: "calc(100% - 3rem)",
                maxWidth: "680px",
                zIndex: 20,
                background: "rgba(21,21,26,0.92)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "14px",
                padding: "1rem 1.25rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "1rem",
                  flexWrap: "wrap",
                }}
              >
                {/* Speed */}
                <div
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <Zap size={14} color="#64748b" />
                  <input
                    type="range"
                    min="100"
                    max="2000"
                    step="100"
                    value={speed}
                    onChange={(e) => setSpeed(parseInt(e.target.value))}
                    style={{ width: "80px" }}
                  />
                  <span
                    style={{
                      fontFamily: "'Share Tech Mono',monospace",
                      fontSize: "0.7rem",
                      color: "#475569",
                    }}
                  >
                    {speed}ms
                  </span>
                </div>

                {/* Playback controls */}
                <div
                  style={{ display: "flex", alignItems: "center", gap: "4px" }}
                >
                  <ControlBtn
                    onClick={() => {
                      setCurrentStep(0);
                      setIsPlaying(false);
                    }}
                    title="Reset"
                  >
                    <RotateCcw size={16} />
                  </ControlBtn>
                  <ControlBtn
                    onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                    disabled={currentStep === 0}
                    title="Prev"
                  >
                    <SkipBack size={16} />
                  </ControlBtn>
                  <button
                    onClick={handlePlayPause}
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "50%",
                      border: "none",
                      background: "#ea2a33",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      boxShadow: "0 0 18px rgba(234,42,51,0.5)",
                      transition: "all 0.2s",
                      margin: "0 4px",
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = "#c9222a";
                      e.currentTarget.style.transform = "scale(1.05)";
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = "#ea2a33";
                      e.currentTarget.style.transform = "scale(1)";
                    }}
                  >
                    {isPlaying ? (
                      <Pause size={20} fill="#fff" />
                    ) : (
                      <Play
                        size={20}
                        fill="#fff"
                        style={{ marginLeft: "2px" }}
                      />
                    )}
                  </button>
                  <ControlBtn
                    onClick={() =>
                      setCurrentStep(
                        Math.min(steps.length - 1, currentStep + 1),
                      )
                    }
                    disabled={currentStep >= steps.length - 1}
                    title="Next"
                  >
                    <SkipForward size={16} />
                  </ControlBtn>
                  <ControlBtn
                    onClick={() => setCurrentStep(steps.length - 1)}
                    title="End"
                  >
                    <FastForward size={16} />
                  </ControlBtn>
                </div>

                <span
                  style={{
                    fontFamily: "'Share Tech Mono',monospace",
                    fontSize: "0.7rem",
                    color: "#475569",
                  }}
                >
                  {currentStep + 1} / {steps.length}
                </span>
              </div>

              {/* Timeline */}
              <div
                style={{
                  width: "100%",
                  height: "5px",
                  background: "#1e293b",
                  borderRadius: "999px",
                  overflow: "hidden",
                  cursor: "pointer",
                }}
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  const pct = (e.clientX - r.left) / r.width;
                  setCurrentStep(Math.round(pct * (steps.length - 1)));
                }}
              >
                <div
                  style={{
                    height: "100%",
                    borderRadius: "999px",
                    width: `${(currentStep / (steps.length - 1)) * 100}%`,
                    background: "linear-gradient(90deg, #3b82f6, #ea2a33)",
                    boxShadow: "0 0 8px rgba(234,42,51,0.5)",
                    transition: "width 0.15s",
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <RightSidebar
          algo={algo}
          inputData={inputData}
          setInputData={setInputData}
          searchTarget={searchTarget}
          setSearchTarget={setSearchTarget}
          onVisualize={handleVisualize}
          showCode={showCode}
          setShowCode={setShowCode}
          showExplanation={showExplanation}
          setShowExplanation={setShowExplanation}
        />
      </div>

      {/* ── Footer Status Bar ── */}
      <footer
        style={{
          height: "28px",
          background: "#0a0a0f",
          borderTop: "1px solid rgba(255,255,255,0.04)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 1rem",
          fontFamily: "'Share Tech Mono',monospace",
          fontSize: "0.62rem",
          color: "#334155",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              color: "#475569",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: isPlaying ? "#ea2a33" : "#475569",
                boxShadow: isPlaying ? "0 0 8px rgba(234,42,51,0.7)" : "none",
              }}
            />
            {isPlaying ? `Processing step #${currentStep + 1}` : "Paused"}
          </span>
          <span>Algorithm: {algo.name}</span>
          {steps.length > 0 && <span>Steps: {steps.length}</span>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <Cpu size={11} /> DSA Visualizer v3.0
          </span>
          <span style={{ color: "#1e293b" }}>|</span>
          <span style={{ color: "#ea2a33", cursor: "pointer" }}>View Logs</span>
        </div>
      </footer>
    </div>
  );
}

// ── Helper: Control Button ────────────────────────────────────────────────────

function ControlBtn({ children, onClick, disabled, title }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      style={{
        width: "36px",
        height: "36px",
        borderRadius: "8px",
        border: "none",
        background: disabled
          ? "rgba(255,255,255,0.02)"
          : "rgba(255,255,255,0.06)",
        color: disabled ? "#1e293b" : "#94a3b8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "all 0.15s",
      }}
      onMouseOver={(e) => {
        if (!disabled) {
          e.currentTarget.style.background = "rgba(255,255,255,0.1)";
          e.currentTarget.style.color = "#fff";
        }
      }}
      onMouseOut={(e) => {
        if (!disabled) {
          e.currentTarget.style.background = "rgba(255,255,255,0.06)";
          e.currentTarget.style.color = "#94a3b8";
        }
      }}
    >
      {children}
    </button>
  );
}
