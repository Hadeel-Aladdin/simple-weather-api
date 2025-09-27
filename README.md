# Weather Api
A simple Node.js & Express API whit the Axios library to fetch weather data from the OpenWeatherMap API and return it as a JSON response.

## Table of Content
[Features](#features)  
[Technologies](#technologies-used)  
[Installation](#installation)

## Features
* Search for the weather of any city
* Current Temperature, feels-like, detailed weather condition, humidity, and wind speed are all displayed
* Track how many times each city has been searched
* A clothing advice are added to the response as an extra note if any city has been searched frequently
* Error Handling for invalid city name, invalid API key, or even a normal server error

## Technologies Used
- Node.js – server environment
- Express.js – web framework
- Axios – for making HTTP requests to the weather API

## How it Works
User search for a city via http://localhost:3000/weather/cityName and then a JSON object returned as a response containing either weather data or an error if it happened.  
Every searched city is saved in an object with how many times it was searched; in order to check which cities are frequently searched for to send a clothing advice that suites the current feels-like temperature.

## Installation
1- Clone this project
`git colne https://github.com/Hadeel-Aladdin/simple-weather-api.git`  
2- Install dependencies inside your folder (via the terminal)
```bash
npm install
npm start
```
3- Open PostMan or a web browser and go to `http://localhost:3000/weather/cityName
`
