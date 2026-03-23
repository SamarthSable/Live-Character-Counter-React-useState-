import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [charCount, setCount] = useState(0);
  const [wordCount, setWord] = useState(0);
  function handleOnchange(value) {
    setText(value);
    let charCount = value.replace(/\s/g, "").length;
    setCount(charCount);

    let wordCount = value.split(" ").length;
    setWord(wordCount);
  }

  return (
    <>
      <div className="counter">
        <textarea
          placeholder="Write Your Text here"
          value={text}
          onChange={(e) => {
            handleOnchange(e.target.value);
          }}
        ></textarea>
        <h1>Character = {charCount}</h1>
        <h1>Words ={wordCount}</h1>
      </div>
    </>
  );
}

export default App;
