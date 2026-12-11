import { useState } from 'react'
import './App.css'
import ItemList from './components/ItemList'
import ItemForm from './components/ItemForm'

function App() {
  const [refresh, setRefresh] = useState(0);

  return (
    <>
          <h1>Items</h1>
          <ItemList refresh={refresh}></ItemList>
          <ItemForm onSuccess={() => setRefresh(prev => prev + 1)}></ItemForm>
    </>
  )
}

export default App
