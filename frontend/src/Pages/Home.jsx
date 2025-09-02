import React from "react";
import { Box, Button, Typography, Paper, Grid } from "@mui/material";
import { Link } from "react-router-dom";
import { FaReact, FaNodeJs, FaDatabase } from "react-icons/fa";

const Home = () => {
  return (
    <Box className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center p-6">
      <Paper
        elevation={10}
        className="bg-white dark:bg-gray-900 rounded-6xl p-8 max-w-4xl w-full shadow-xl"
      >
        <Grid container spacing={4} className="items-center">
          {/* Left Section */}
          <Grid item xs={12} md={6} className="text-center md:text-left">
            <Typography
              variant="h3"
              className="font-extrabold text-gray-900  mb-4"
            >
              Welcome to MERN Stack
            </Typography>
            <Typography
              variant="body1"
              className="text-gray-700 dark:text-gray-300 mb-6"
            >
              Build modern web applications using MongoDB, Express, React, and
              Node.js. Fast, scalable, and beautiful.
            </Typography>

            <Box className="flex flex-wrap gap-3 justify-center md:justify-start">
              <Button
                component={Link}
                to="/create"
                variant="contained"
                className="bg-blue-600 hover:bg-blue-700"
              >
                Get Started
              </Button>
              <Button
                component={Link}
                to="/read"
                variant="outlined"
                className="border-blue-600 text-blue-600 hover:bg-blue-50"
              >
                Learn More
              </Button>
            </Box>
          </Grid>

          {/* Right Section */}
          <Grid
            item
            xs={12}
            md={6}
            className="flex justify-center md:justify-end mt-6 md:mt-0"
          >
            <Box className="flex flex-col gap-6 items-center">
              <FaReact className="text-blue-500 text-6xl animate-bounce" />
              <FaNodeJs className="text-green-500 text-6xl animate-bounce delay-200" />
              <FaDatabase className="text-yellow-500 text-6xl animate-bounce delay-400" />
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default Home;
