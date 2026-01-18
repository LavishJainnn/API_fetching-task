import useFetch from './useFetch'

const App = () => {
  const { data, loading, error } = useFetch("https://api.escuelajs.co/api/v1/products")
  
  if (loading) return <p className='align-middle justify-center flex text-center w-screen'>Loading...</p>
  if (error) return <p className='align-middle justify-center flex text-center w-screen text-red-500'>Error: check your network connection</p>

  return (
    <div className="grid grid-cols-4 gap-4 p-4">
      {data.map((item) => (
        <div key={item.id} className="border p-3 rounded">
            <img
                src={item.images?.[0]}
                alt={item.title}
                className="w-full h-40 object-cover"
            />
            <h2>{item.title}</h2>
            <p>
                {item.description.length > 50 ? item.description.slice(0, 25) + "..." : item.description}
            </p>

          <p>₹ {item.price}</p>
        </div>
      ))}
    </div>
  )
}

export default App
