import React, { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import Header from './Header';
import Footer from './Footer';

const CreateUser = () => {
  const [formData, setFormData] = useState({
    username: '',
    firstName: '',
    lastName: '',
    password: '',
    role: 'client' 
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      
      const response = await axios.post('http://localhost:3001/create-user', formData);
      console.log(response.data);
      toast.success('User created successfully!');
      setFormData({ username: '', firstName: '', lastName: '', password: '', role: 'client' });
    } catch (error) {
      console.error(error);
      toast.error('Error creating user: ' + error.response.data.message);
    }
  };

  return (
    <>
    <ToastContainer position="top-center" />
        <Header />
            <form onSubmit={handleSubmit}>
            <input
                type="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                required
            />
            <input
                type="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name"
                required
            />
            <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Username"
                required
            />
            <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                required
            />
            <select name="role" value={formData.role} onChange={handleChange}>
                <option value="client">Client</option>
                <option value="student">Student</option>
            </select>
            <button type="submit">Create User</button>
            </form>
        <Footer />
    </>
  );
};

export default CreateUser;
