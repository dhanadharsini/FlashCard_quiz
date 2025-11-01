import './App.css'
import React,{useState,useEffect,useRef} from 'react';
import FlashCardList from './FlashCardList'
import axios from 'axios'

function App() {
const [FlashCards,SetFlashCards]=useState([])
const [Categories,setCategories]=useState([])
const categoryEl=useRef()
const amountRef=useRef()
useEffect(()=>{
  axios
  .get('https://opentdb.com/api_category.php')
  .then(res=>{
    setCategories(res.data.trivia_categories)
  }) 
},[])


function decodeString(str){
  const textArea=document.createElement('textarea')
  textArea.innerHTML=str
  return textArea.value
}
function handleSubmit(e){
  e.preventDefault()
   axios
      .get('https://opentdb.com/api.php',{
        params:{
          amount:amountRef.current.value,
          category:categoryEl.current.value
        }
      })
      .then(res=>{
        SetFlashCards(res.data.results.map((questionItem,index)=>{
          const answer=decodeString(questionItem.correct_answer)
          const result=[...questionItem.incorrect_answers,answer]
          const options=result.map((option)=>{
            return decodeString(option)
          })
          return{
            id:`${index}-${Date.now()}`,
            question:decodeString(questionItem.question),
            answer:answer,
            options:options.sort(()=>Math.random() - .5)
          }
        }))
      })
}
  return (
    <>
    <form className="header" onSubmit={handleSubmit}>
     <div className="form-group">
       <label htmlFor="category">Category</label>
       <select id="category" ref={categoryEl}>
        {Categories.map((category)=>{
          return <option value={category.id} key={category.id} className='option'>{category.name}</option>
        })}
        <option></option>
       </select>
     </div>
     <div className="form-group">
       <label htmlFor="amount">Number of questions</label>
       <input type="number" id='amount' min='1'step="1" defaultValue={10} ref={amountRef}/>
       </div>
       <div className="form-group">
       <button className='btn'>Generate</button>
       </div>
    </form>
      <FlashCardList flashcards={FlashCards}/>
    </>
  )
}

export default App
