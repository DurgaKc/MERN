import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Divider,
  Button,
  Box,
  CircularProgress,
} from "@mui/material";
import { Email, Person, Cake, Lock } from "@mui/icons-material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

// fetch all users
const fetchUsers = async () => {
  const response = await fetch("http://localhost:5000");
  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }
  return response.json(); // should be an array of users
};

const Read = () => {
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });
  //delete user
  const deleteUser = async (_id)=>{
    const response = await fetch(`http://localhost:5000/${_id}`,{
      method:"DELETE"
    });
    if(!response.ok)throw new Error("Failed to delete user");
    return response.json();
  }
// mutation for deleting user
 const mutation = useMutation({
  mutationFn: deleteUser,
  onSuccess :() =>{
    toast.success("User deleted successfully!");
     // refetch users after successful deletion
    queryClient.invalidateQueries({ queryKey:["users"]})
  },
 });
  return (
    <Box sx={{ display: "flex",     flexDirection: "row",
 flexWrap: "wrap", gap: 2, p: 2 }}>
      {/* Loading */}
      {isLoading && (
        <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
          <CircularProgress />
        </Box>
      )}

      {/* Error */}
      {error && (
        <Typography color="error" align="center" sx={{ width: "100%" }}>
          {error.message}
        </Typography>
      )}

      {/* Users list */}
      {data &&
        Array.isArray(data) &&
        data.map((user, index) => (
          <Card
            key={user.id || index}
            sx={{
              maxWidth: 400,
              flex: "1 1 300px",
              borderRadius: "16px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 15px 35px rgba(0,0,0,0.12)",
              },
            }}
          >
            {/* Header */}
            <Box
              sx={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                p: 2,
                textAlign: "center",
                borderTopLeftRadius: "16px",
                borderTopRightRadius: "16px",
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: "600" }}>
                User Profile
              </Typography>
              <Typography variant="subtitle1" sx={{ opacity: 0.9,fontWeight: "800" }}>
               {user.name}
              </Typography>
            </Box>

            <CardContent sx={{ p: 2 }}>
              <Divider sx={{ mb: 2 }} />

              {/* User fields */}
              <Box sx={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Email sx={{ color: "#667eea", mr: 1.5, fontSize: "20px" }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: "500" }}>
                      {user.email || "N/A"}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Person sx={{ color: "#667eea", mr: 1.5, fontSize: "20px" }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Gender
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: "500" }}>
                      {user.gender || "N/A"}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Cake sx={{ color: "#667eea", mr: 1.5, fontSize: "20px" }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Age
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: "500" }}>
                      {user.age ? `${user.age} years` : "N/A"}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Lock sx={{ color: "#667eea", mr: 1.5, fontSize: "20px" }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Password
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: "500" }}>
                      {user.password}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* Buttons */}
              <Box sx={{ display: "flex", justifyContent: "center", mt: 3, gap: 2 }}>
                <Button variant="contained" component={Link} to={`/update/${user._id}`}>Edit Profile</Button>
                <Button variant="outlined" color="error" onClick={() => mutation.mutate(user._id)}disabled={mutation.isLoading}>
                   {mutation.isLoading ? "Deleting..." : "Delete"}
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))}
    </Box>
  );
};

export default Read;
