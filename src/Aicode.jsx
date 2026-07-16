import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import Editor from "@monaco-editor/react";
import { useState } from "react";
import axios from "axios";
import AnalysisResult from "../AnalysisResult.jsx";



const AiCodeAnalyser = () => {
  const [language, setLanguage] = useState("javascript");
  const [Loading,setLoading]=useState(false)

  const [code, setCode] = useState(`function login(user){

  if(user.password.length < 8){
      return "Weak Password";
  }

  return authenticate(user);

}`);
const languages = [
  "javascript",
  "typescript",
  "python",
  "java",
  "c",
  "cpp",
  "csharp",
  "php",
  "go",
  "rust",
  "swift",
  "kotlin",
  "dart",
  "ruby",
  "scala",
  "r",
  "sql",
  "html",
  "css",
  "json",
  "xml",
  "yaml",
  "markdown",
  "shell",
  "powershell"
];


  const[Result,setResult]=useState("")

async function handlesubmit(){
   setLoading(true)
  const userdata={
     usercode:code,
      userlanguage:language
  }

  try{
    const res= await axios.post("https://ai-code-analyser-backend-1.onrender.com/code",userdata);
    setResult(res.data.choices[0].message.content)
   if(res){
    setLoading(false)
   }
  }

  catch(err){
    console.log(err.response.message);
    setLoading(false)
  }

   
}
 


  return (
    <>
    <div className="app-bg min-vh-100 d-flex align-items-center">
      <div className="container py-5">
        <div className="row  g-5">

          {/* Left Side */}
          <div className="col-lg-6">

            <span className="badge bg-primary px-3 py-2 rounded-pill shadow-sm mb-3">
              <i className="bi bi-stars me-2"></i>
              AI Powered Code Review
            </span>

            <h1 className="display-3 fw-bold text-white">
              AI Code
              <span className="text-info"> Analyser</span>
            </h1>

            <p className="lead text-light mt-4">
              Analyze your source code using Artificial Intelligence.
              Detect bugs, improve performance, enhance security,
              and receive professional coding suggestions instantly.
            </p>

            <div className="d-flex flex-wrap gap-3 mt-4">
              <button className="btn btn-info btn-lg px-4 rounded-pill shadow">
                <i className="bi bi-lightning-charge-fill me-2"></i>
                Start Analysing
              </button>

              <button className="btn btn-outline-light btn-lg rounded-pill px-4">
                <i className="bi bi-play-circle me-2"></i>
                Live Demo
              </button>
            </div>

            <div className="row mt-5">

              <div className="col-4">
                <h3 className="fw-bold text-info">99%</h3>
                <small className="text-light">Bug Detection</small>
              </div>

              <div className="col-4">
                <h3 className="fw-bold text-info">24/7</h3>
                <small className="text-light">AI Assistant</small>
              </div>

              <div className="col-4">
                <h3 className="fw-bold text-info">10x</h3>
                <small className="text-light">Faster Review</small>
              </div>

            </div>

          </div>

          {/* Right Side */}

          <div className="col-lg-6">

            <div className="glass-card p-4">

              

              <div className="editor-container">

  <div className="editor-header">

    <div className="d-flex gap-2">
      <span className="circle bg-danger"></span>
      <span className="circle bg-warning"></span>
      <span className="circle bg-success"></span>
    </div>

   <select
  className="form-select form-select-sm language-select"
  value={language}
  onChange={(e) => setLanguage(e.target.value)}
>
  {languages.map((lang) => (
    <option key={lang} value={lang}>
      {lang.toUpperCase()}
    </option>
  ))}
</select>

  </div>

  <Editor
    height="400px"
    language={language}
    theme="vs-dark"
    value={code}
    onChange={(value)=>setCode(value)}
    options={{
      fontSize:15,
      minimap:{enabled:false},
      automaticLayout:true,
      scrollBeyondLastLine:false,
      wordWrap:"on"
    }}
  />

  <button onClick={handlesubmit} className="btn btn-info w-100 mt-3 py-2">
      
      {Loading ?
       <><div class="spinner-border" role="status">
  <span class="sr-only"></span>
  
</div>
</> :
      <> <i className="bi bi-robot me-2"></i>
      Analyse Code</>}
  </button>
</div>

             

            </div>

          </div>

        </div>

       

      </div>
      
    </div>
     <AnalysisResult Result={Result} />
     </>
  );
};

export default AiCodeAnalyser;