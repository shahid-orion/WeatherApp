import { Sun } from 'lucide-react'

const LoadingScreen = () => {
  return (
    <div className="bg-gradient-to-br from-[#394F68] to-[#183B7E] min-h-screen flex flex-col items-center justify-center text-white px-6">
      <Sun className="h-24 w-24 animate-bounce mb-10 text-yellow-400" />
      <h1 className="text-4xl md:text-6xl font-bold text-center mb-6 animate-pulse">
        Loading City Weather Information
      </h1>
      <h2 className="text-lg md:text-xl font-medium text-slate-200 text-center animate-pulse">
        Hold on! We are crunching the numbers and generating an AI summary of
        the weather!
      </h2>
    </div>
  )
}

export default LoadingScreen
