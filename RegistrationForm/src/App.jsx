import { useState } from 'react';
import './App.css';
import UserTable from './UserTable';

function App() {
  const genderList = [
    { label: 'Male', id: 'male' },
    { label: 'Female', id: 'female' },
    { label: 'Others', id: 'others' }
  ];

  const languageList = [
    { label: 'English', id: 'english' },
    { label: 'Telugu', id: 'telugu' },
    { label: 'Hindi', id: 'hindi' }
  ];

  const statusList = ['Student', 'Working', 'Unemployed'];

  const labels = [
    { label: "First Name", id: "fname" },
    { label: "Last Name", id: "lname" },
    { label: "Password", id: "password" }
  ];

  const [formData, setFormData] = useState({
    fname: "",
    lname: '',
    password: '',
    gender: '',
    status: '',
    profile: ''
  });

  const [languagesKnown, setLanguagesKnown] = useState([]);
  const [showTable, setShowTable] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenderChange = (e) => {
    setFormData({ ...formData, gender: e.target.value });
  };

  const handleStatusChange = (e) => {
    setFormData({ ...formData, status: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, profile: e.target.files[0]?.name || '' });
  };

  const handleLanguageChange = (e) => {
    const value = e.target.id;
    if (e.target.checked) {
      setLanguagesKnown([...languagesKnown, value]);
    } else {
      setLanguagesKnown(languagesKnown.filter((lang) => lang !== value));
    }
  };

  const showAlert = () => {
    const { fname, lname, password, gender, status } = formData;

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{6,}$/;

    if (!fname || !lname || !password || !gender || !status) {
      alert("Please fill all required fields");
      return;
    }

    if (!passwordRegex.test(password)) {
      alert("Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character.");
      return;
    }

    const newFormData = { ...formData, languagesKnown };
    const existing = JSON.parse(localStorage.getItem("users")) || [];
    const updated = [...existing, newFormData];
    localStorage.setItem("users", JSON.stringify(updated));

    alert('Registration successful');
    setShowTable(true);
  };

  return (
    <>
      {!showTable ? (
        <form>
          <h2>Registration Form</h2>

          {labels.map((data) => (
            <div key={data.id}>
              <label>{data.label}:</label>
              <input type="text" name={data.id} onChange={handleInputChange} /> <br /><br />
            </div>
          ))}

          <label>Gender:</label> <br />
          {genderList.map((gender) => (
            <div key={gender.id}>
              <input type="radio" value={gender.id} name="gender" onChange={handleGenderChange} />
              <label>{gender.label}</label> <br />
            </div>
          ))}
          <br />

          <label>Languages Known:</label> <br />
          {languageList.map((language) => (
            <div key={language.id}>
              <input type="checkbox" id={language.id} onChange={handleLanguageChange} />
              <label htmlFor={language.id}>{language.label}</label> <br />
            </div>
          ))}

          <br />
          <label htmlFor="status">Employment Status:</label>
          <select id="status" name="status" onChange={handleStatusChange}>
            <option value="">-- Select --</option>
            {statusList.map((status) => (
              <option key={status} value={status}>{status}</option> 
            ))}
          </select>
          <br /><br />

          <label htmlFor="profile">Upload Profile Image:</label><br />
          <input type="file" id="profile" name="profile" accept="image/*" onChange={handleFileChange} />
          <br /><br />

          <button type="button" onClick={showAlert}>Register</button>
          <button type="button" style={{ marginLeft: '250px' }}>Cancel</button>
        </form>
      ) : (
        <UserTable />
      )}
    </>
  );
}

export default App;
