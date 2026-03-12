import React, { useState } from 'react';
import "./App.css";


function InputField({ label, type, name, value, onChange }) {
  return (
    <div className="input-field">
      <label className="input-label">{label}</label>
      <input 
        className="input-input"
        type={type}
        name={name}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

function CheckboxField({ label, name, checked, onChange }) {
  return (
    <div className="input-field">
      <label className="input-label">
        <input 
          className="input-checkbox"
          type="checkbox"
          name={name}
          checked={checked}
          onChange={onChange}
        />
        {label}
      </label>
    </div>
  );
}

function FillForm() {
  const [formData, setFormData] = useState({
    //initialize the form data using usestate hook
    firstName: "",
    lastName: "",
    email: "",
    agree: false
  });

  const handleChange = (event) => { 
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Form Data:", formData);
    alert(`Submitted: ${formData.firstName} ${formData.lastName} - ${formData.email}`);
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2>Fill Form</h2>
      <InputField 
        label="First Name:" 
        type="text" 
        name="firstName" 
        value={formData.firstName} 
        onChange={handleChange} 
      />
      <InputField 
        label="Last Name:" 
        type="text" 
        name="lastName" 
        value={formData.lastName} 
        onChange={handleChange} 
      />
      <InputField 
        label="Email:" 
        type="email" 
        name="email"
        value={formData.email} 
        onChange={handleChange} 
      />
      <CheckboxField 
        label="I agree to the terms and conditions"
        name="agree"
        checked={formData.agree}
        onChange={handleChange} 
      />
      <button type="submit">Submit</button>
    </form>
  );
}
export default FillForm;