const { default: axios } = require('axios');
const express = require('express')
const compilerRoute = express.Router();

compilerRoute.post("/data", async (req,res) => {

  const {currentLanguage,code,input} = req.body;
  console.log(req.body);
  const RAPID_API_KEY = "4f79ead884msh3f9bbb263a53edcp1ecb16jsn"
  //enter your api keys
  const Base_URl = "https://judge0-ce.p.rapidapi.com"
  let language_id = 71;

  switch (currentLanguage){
    case "Python" :
      language_id = 71;
      break;
    case "Java" :
      language_id = 62;
      break;
    case "C++" :
      language_id = 54;
      break;
    case "C" :
      language_id = 50;
      break;
    case "C#" :
      language_id = 51;
      break;
    case "PHP" :
      language_id = 68;
      break;
    case "R" :
      language_id = 80;
      break;
    case "Go" :
      language_id = 60;
      break;
    case "JavaScript" :
      language_id = 63;
      break;
    case "Ruby" :
      language_id = 72;
      break;
    case "Dart" :
      language_id = 90;
      break;
    case "Swift" :
      language_id = 83;
      break;
    case "Kotlin" :
      language_id = 78;
      break;
    case "Rust" :
      language_id = 73;
      break;
    default :
      console.log("error while selecting language");
      break;
  }

  try{
    const response = await axios.post(`${Base_URl}/submissions?base64_encoded=false&wait=true`,{
      language_id: language_id,
      source_code: code,
      stdin: input
    },
    {
      headers: {
      "x-rapidapi-host": "judge0-ce.p.rapidapi.com",
      "x-rapidapi-key": RAPID_API_KEY,
      "Content-Type": "application/json",
    },
  }
  );
  res.json(response.data)
  }catch(error){
    console.error(error)
  }
})

module.exports = compilerRoute;
