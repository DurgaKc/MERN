import React, { useState } from "react";
import {
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
} from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AddUserForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    gender: "",
    age: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // React Query mutation
  const mutation = useMutation({
    mutationFn: async (userData) => {
      const response = await fetch("http://localhost:5000/users", {
        method: "POST",
        body: JSON.stringify(userData),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Failed to add Data");
      }

      return result;
    },
    onSuccess: (data) => {
      toast.success("User added successfully!");
      setFormData({ name: "", email: "", gender: "", age: "", password: "" });
      console.log("Result:", data);
       navigate("/read");
    },
    onError: (error) => {
      toast.error(error.message);
      console.log("Error:", error);
    },
  });

const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-lg space-y-4"
    >
      <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
        User Registration
      </h2>

      <TextField
        label="Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        fullWidth
        required
      />
      <TextField
        sx={{ marginTop: "20px" }}
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        fullWidth
        required
      />
      <FormControl fullWidth sx={{ marginTop: "20px" }} required>
        <InputLabel>Gender</InputLabel>
        <Select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          label="Gender"
        >
          <MenuItem value="male">Male</MenuItem>
          <MenuItem value="female">Female</MenuItem>
          <MenuItem value="other">Other</MenuItem>
        </Select>
      </FormControl>
      <TextField
        sx={{ marginTop: "20px" }}
        label="Age"
        name="age"
        type="number"
        value={formData.age}
        onChange={handleChange}
        fullWidth
      />
      <TextField
        sx={{ marginTop: "20px" }}
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        fullWidth
        required
      />
      <Button
        sx={{ marginTop: "20px", borderRadius:"12px" }}
        type="submit"
        variant="contained"
        fullWidth
        disabled={mutation.isLoading}
      >
        {mutation.isLoading ? "Submitting..." : "Submit"}
      </Button>
    </Box>
  );
};

export default AddUserForm;
