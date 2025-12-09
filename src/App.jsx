import { useState } from 'react'
import validator from 'validator'
import './index.css'

const App = () => {
  const [errorMessage, setErrorMessage] = useState("");

  const validate = (value) => {
    if(validator.isStrongPassword(value, {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    })) {
      setErrorMessage("The Password is Strong")
    }else{
      setErrorMessage("The Password is Weak")
    }
  }

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <pre className='flex flex-col items-center text-center'>
        <h2 className='font-bold text-4xl mb-7'>Checking password strength in ReactJS</h2>
        <span>Enter password: </span><input className='border border-gray-300 px-3 py-1 rounded focus:outline-0' type="text" onChange={(e) => validate(e.target.value)} /><br/>
        {errorMessage === "" ? null : 
        <span className='block mt-3 text-2xl font-semibold'>{errorMessage}</span>
        }
      </pre>
    </div>
  )
}

export default App
