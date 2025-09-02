import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  CircularProgress,
  Alert
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Update = () => {
  const { _id } = useParams();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    gender: "",
    age: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // Fetch user data by ID - FIXED ENDPOINT
  const { data: userData, isLoading, error: fetchError, isError } = useQuery({
    queryKey: ["user", _id],
    queryFn: async () => {
      try {
        const res = await axios.get(`http://localhost:5000/${_id}`);
        return res.data;
      } catch (error) {
        throw new Error(
          error.response?.data?.error || 
          "Failed to fetch user data. Please check if the user exists."
        );
      }
    },
    enabled: !!_id,
    retry: 1,
  });

  // Prefill form when data loads
  useEffect(() => {
    if (userData) {
      setFormData({
        name: userData.name || "",
        email: userData.email || "",
        gender: userData.gender || "",
        age: userData.age || "",
        password: "", // Don't prefill password for security
      });
    }
  }, [userData]);

  // Form validation
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
    if (!formData.gender) newErrors.gender = "Gender is required";
    if (formData.age && (formData.age < 1 || formData.age > 120)) newErrors.age = "Age must be between 1 and 120";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Mutation for updating user - FIXED ENDPOINT
  const mutation = useMutation({
    mutationFn: async (updatedUser) => {
      // Remove empty password field if not changing password
      const dataToSend = { ...updatedUser };
      if (!dataToSend.password) {
        delete dataToSend.password;
      }
      
      const res = await axios.put(
        `http://localhost:5000/${_id}`,
        dataToSend
      );
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("User updated successfully!");
      navigate("/read");
    },
    onError: (error) => {
      console.error("Update failed:", error);
      toast.error(error.response?.data?.error || error.message);
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleEdit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      mutation.mutate(formData);
    }
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
        <Typography variant="h6" sx={{ ml: 2 }}>
          Loading user data...
        </Typography>
      </Box>
    );
  }

  if (isError) {
    return (
      <Box maxWidth="md" mx="auto" mt={4} p={2}>
        <Alert severity="error" sx={{ mb: 2 }}>
          Error loading user: {fetchError.message}
        </Alert>
        <Button variant="contained" onClick={() => navigate("/read")}>
          Back to Users List
        </Button>
      </Box>
    );
  }

  return (
    <Box
      component="form"
      onSubmit={handleEdit}
      sx={{
        maxWidth: "500px",
        mx: "auto",
        mt: 4,
        p: 4,
        border: "1px solid",
        borderColor: "grey.300",
        borderRadius: 2,
        boxShadow: 3
      }}
    >
      <Typography variant="h4" component="h2" textAlign="center" color="primary" gutterBottom>
        Edit User Data
      </Typography>

      <TextField
        label="Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        fullWidth
        required
        margin="normal"
        error={!!errors.name}
        helperText={errors.name}
      />
      
      <TextField
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        fullWidth
        required
        margin="normal"
        error={!!errors.email}
        helperText={errors.email}
      />
      
      <FormControl fullWidth margin="normal" required error={!!errors.gender}>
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
        {errors.gender && (
          <Typography variant="caption" color="error" sx={{ ml: 2 }}>
            {errors.gender}
          </Typography>
        )}
      </FormControl>
      
      <TextField
        label="Age"
        name="age"
        type="number"
        value={formData.age}
        onChange={handleChange}
        fullWidth
        margin="normal"
        error={!!errors.age}
        helperText={errors.age}
        inputProps={{ min: 1, max: 120 }}
      />
      
      <TextField
        label="New Password (leave blank to keep current)"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        fullWidth
        margin="normal"
        helperText="Only enter a password if you want to change it"
      />
      
      <Button
        sx={{ mt: 3, borderRadius: 2 }}
        type="submit"
        variant="contained"
        fullWidth
        disabled={mutation.isLoading}
      >
        {mutation.isLoading ? <CircularProgress size={24} /> : "Update User"}
      </Button>
      
      {mutation.isError && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {mutation.error.message}
        </Alert>
      )}
    </Box>
  );
};

export default Update;