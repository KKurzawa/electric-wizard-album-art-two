import './App.css'
import Space from '../public/images/Space.jpg'

const App = () => {
  return (
    <main className='absolute top-4 left-10 flex justify-center items-center main w-[900px] h-[900px]'>
      <img src={Space} className='space relative h-full' />
      <h1 className='name text-5xl absolute top-[22rem]'>Kris Kurzawa</h1>
      <h2 className='title text-[5rem] absolute'>Electric Wizard</h2>

      <div className="shape-one absolute z-10 w-36 h-36 rounded-full"></div>
      <div className="shape-two absolute z-10 w-20 h-20 rounded-full"></div>
      <div className="shape-three absolute z-10 w-20 h-20 rounded-full"></div>
      <div className="shape-four absolute z-10 w-48 h-48 rounded-full"></div>
      <div className="shape-five absolute z-10 w-72 h-72 rounded-full"></div>

      <div className='big-circle absolute rounded-full w-[30rem] h-[30rem]'></div>
    </main>
  )
}

export default App