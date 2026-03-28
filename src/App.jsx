import { useState } from 'react'
import './App.css'
import { ArrowBigRight, Plus } from 'lucide-react'


function App() {
  const [src, setSRC] = useState()
  const [width, setWidth] = useState()
  const [height, setHeight] = useState()
  const [suggestedHeight, setSuggestedHeight] = useState(0)
  const [suggestedWidth, setSuggestedWidth] = useState(0)

  const handleImage = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*' // only photos
    input.onchange = (e) => {
      const file = e.target.files[0]
      if (file) {
        console.log('Selected file:', file.name)
        const url = URL.createObjectURL(file)
        console.log('Image URL:', url)
        setSRC(url)
        const image = new Image()
        image.src = url
        image.onload = () => {
          console.log('Image dimensions:', image.width, 'x', image.height)
          setWidth(image.width)
          setHeight(image.height)
        }
      }
    }
    input.click() // button click inout tag create hoga to open file tag
  }
  
  const findHeight = (e) => {
    e.preventDefault()
    const newwidth = e.target.width.value
    const suggestedHeight = Math.round((newwidth * height) / width)
    setSuggestedHeight(suggestedHeight)
  }
  
  const findWidth = (e) => {
    e.preventDefault()
    const newheight = e.target.height.value
    const suggestedWidth = Math.round((newheight * width) / height)
    setSuggestedWidth(suggestedWidth)
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
      <div className='font-bold text-3xl mb-8'>Image Sizer</div>
      <div className='w-9/12 max-w-md py-12 bg-gray-200 rounded-lg flex flex-col items-center gap-4'>
        <button onClick={handleImage} className='text-black flex items-center gap-2 text-lg'>
          <Plus /> Add Image
        </button>
        <div>
          {src && <img src={src} alt="Selected" className='max-w-full max-h-96 object-contain' />}

        </div>

        <div className='bg-white rounded-xl p-8 grid grid-cols-2 gap-12'>
          <div className=''>
            <h1 className='mb-3 w-fit bg-rose-500 py-3 px-4 font-bold text-lg text-white'>Height Finder</h1>
            <form className='' onSubmit={findHeight}>
              <input 
                // value={width}
                onChange={e => setWidth(Number(e.target.value))}
                label="Width"
                name='width'
                type='number'
                className='border border-gray-300 p-3 rounded '
              />
              <button className='mt-3 p-2 rounded bg-indigo-600 text-white flex items-center gap-1' > <ArrowBigRight /> Find </button>
            <h1 className='text-bold'> Height Suggestion : {suggestedHeight} </h1>
            </form>
          </div>
          <div className=''>
            <h1 className='mb-3 w-fit bg-rose-500 py-3 px-4 font-bold text-lg text-white'>Width Finder</h1>
            <form className='' onSubmit={findWidth}>
              <input 
                // value={height}
                onChange={e => setHeight(Number(e.target.value))}
                label="Height"
                name='height'
                type='number'
                className='border border-gray-300 p-3 rounded '
              />
              <button className='mt-3 p-2 rounded bg-indigo-600 text-white flex items-center gap-1' > <ArrowBigRight /> Find </button>
            <h1 className='text-bold'> Width Suggestion : {suggestedWidth} </h1>
            </form>
          </div>
        </div>
        <div>

        </div>
      </div>
    </div>
  )
}

export default App
