import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  
   const genderList = [
    {label:'Male', id:'male'}, 
    {label:  'Female', id:'female'}, 
    {label: 'Others', id:'others'}
    ]; 
   const languageList = 
   [
    {label:'English', id:'english'}, 
    {label:  'Telugu', id:'telugu'}, 
    {label: 'Hindi', id:'hindi'}
    ]; 
   const statusList = ['Student', 'Working', 'unemployed']; 
   const labels = [
    {label:"First Name", id:"fname"},
    {label:"Last Name", id:"lname"},
    {label:"Password", id:"password"}              
   ];  

   const [formData, setFormData] = useState ({
    fname:"",
    lname: '',
    password: '',
    gender: '', 
    status: '', 
    profile: ''
   });  

   const handleInputChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
   }; 

   const handleGenderChange = (e) => {
    setFormData({...formData, gender: e.target.value});
   }; 

   const handleStatusChange = (e) => {
    setFormData({...formData, status: e.target.value}); 
   }

   

  const handleFileChange = (e) => {
    setFormData({...formData, profile: e.target.files[0]?.name || ''})
  }; // ?. is optional chaining operator : it allows us to safely access nested properties of an object without causing an error if a property 
  // along the chain doesnt exist 
   
  
  
   const showAlert = () => { 

    const existing = JSON.parse(localStorage.getItem("users")) || []; 
    
    const updated = [...existing, formData]; 
    
    localStorage.setItem("users", JSON.stringify(updated)); 

    alert('Registration successful'); 
      
  };

  return (
    <>
     <form>
      <h2>Registration Form</h2> 
      
      {
        labels.map((data) => (
           
           <> 
           <label>{data.label}:</label> 
           <input type="text" name={data.id} onChange={handleInputChange}></input> <br></br> <br></br>
           </>
         
        ))
      }
       
       <label >Gender:</label> <br></br> 
      {    

          genderList.map((gender) => (
            <>
             <input type="radio" value={gender.id} name="gender" onChange={handleGenderChange}></input>  
             <label>{gender.label}</label>  <br />   
            </>
        ))
      } 
      <br></br> 
        <label >Languages Known:</label>  <br></br>
        { 
            languageList.map((language ) => (
              <>
                 <input type="checkbox"  id={language.id} ></input> 
                 <label for={language.id}>{language.label}</label> <br></br>     
              </>
            )) 

        } 
         <br></br>
        <label htmlFor="status">Employment status:</label> 
        <select id="status" name="status" onChange={handleStatusChange}>  
          {   statusList.map((data) => ( 
              
              <option value={data}>{data}</option> 
               
             )) 
          }
          </select> <br></br>
            
         
        
        <label htmlFor="profile">Upload Profile Image:</label> <br></br> <br></br>
            <input type="file" id="profile" name="profile" accept="image/*" onChange={handleFileChange}/> 
            <br></br> <br></br>
           <button type="button" onClick={showAlert}>Register</button> 
            <button type="button" style={{marginLeft: '250px'}}>Cancel</button>  
            
           



     </form>
    </>
  )
}

export default App;
