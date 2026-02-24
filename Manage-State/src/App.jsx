import { ThemeProvider } from "./assets/ContextBg"
import { SubjectContext } from "./ContextApi/ContextData"
import MainBox from "./ContextApi/MainBox"
import Single from "./ContextApi1/Single"
import Time from "./ContextProvider/Time"


function App() {
  return (
      // <MainBox />
      // <ThemeProvider>
      // <Single />
      // </ThemeProvider>
      <>
      <Time />
      </>
  )
}

export default App


































// const [status, setStatus] = useState("");
//   const [answer, setAnswer] = useState("");
//   const [error, setError] = useState(null);


//   const handelInputField = (e) => {
//     setAnswer(e.target.value);
//   }

//   async function handelSubmit(e) {
//     e.preventDefault();
//     setStatus("Checking Answer ...");
//     try {
//       await CheckAnswer(answer);
//       setStatus(`Your Answer ${answer} is Correct 🎉`)
//     } catch(err){
//       setStatus('');
//       setError(err);
//     }
//   }


//   return (
//     <div className="w-screen h-screen flex flex-col justify-center items-center gap-5">
//       <h1 className="text-2xl">Which Country have the Largest Place ?</h1>
//       <form onSubmit={handelSubmit} >
//         <input
//           type="text"
//           value={answer}
//           placeholder="Enter the Answer"
//           className="w-100 h-10 border-2 border-black rounded-md p-2"
//           disabled={status === "Checking Answer ..."}
//           onChange={handelInputField}
//         />
//         <button
//           className="w-50 p-2 border-2 border-black bg-blue-500 text-white rounded-md"
//           disabled={answer.length === 0 || status === "Checking Answer ..."}
//         >Submit</button>
//       </form>
//       {status && <h1 className="text-xl">{status}</h1>}
//       {error !== null && <p className="text-red-500 text-xl Error">{error.message}</p>}
//     </div>
//   )
// }

// function CheckAnswer(answer) {
//   return new Promise((resolve, reject) => {
//     const giveAnswer = answer.toLowerCase() === "russia";
//     setTimeout(() => {
//       if (giveAnswer) {
//         resolve();
//       }
//       else {
//         reject(new Error(`You are Guessing ${answer} But Your Answer is Wrong!`));
//       }
//     }, 1500)
//   })