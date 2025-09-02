import React from "react";
import { Grid, Typography, Box, Paper } from "@mui/material";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Create Post", path: "/create" },
    { name: "All Post", path: "/read" },
    { name: "Update Post", path: "/update/:_id" }, // ✅ fixed
  ];

  return (
    <Paper elevation={3}>
      <Grid
        container
        sx={{
          backgroundColor: "#0b57a3",
          padding: "0.95rem 2rem",
          alignItems: "center",
        }}
      >
        {/* Logo */}
        <Typography
          variant="h6"
          sx={{
            color: "#38BDF8", // sky blue
            fontWeight: "bold",
            marginRight: 4,
            cursor: "pointer",
            "&:hover": { color: "#0EA5E9" },
          }}
        >
          MERN
        </Typography>

        {/* Navigation Links */}
        <Box sx={{ display: "flex", gap: 3 }}>
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              style={({ isActive }) => ({
                textDecoration: "none",
                color: isActive ? "#FACC15" : "#FFFFFF", // active = golden
                fontWeight: isActive ? "bold" : "normal",
                transition: "color 0.3s",
              })}
            >
              <Typography sx={{ "&:hover": { color: "#FACC15" } }}>
                {item.name}
              </Typography>
            </NavLink>
          ))}
        </Box>
      </Grid>
    </Paper>
  );
};

export default Navbar;
