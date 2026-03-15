import { useState } from "react";

export default function HomePage() {
  const [x,setX] = useState(10);
  const increment = () => {
    setX(x+1)
  }
  return (
    <>
      <div>HomePage</div>
      <h1 className="text-5xl pl-5">{ x }</h1>
      <button
        type="submit"
        onClick={ increment }
        class="w-3xl bg-blue-900 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer flex items-center justify-center gap-2 shadow-md hover:shadow-lg mt-2"
      >
        <i class="ri-login-box-line"></i>
        incrementer
      </button>
    </>
  )
}
