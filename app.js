/**
 * Import required modules
 */
const express = require('express')
const axios = require('axios')

/**
 * Define Global constants
 */
const app = express()
const apikey = '16224570a9ccfad1925c37bdb68f5edb'
let frequentCities = {} // An object to track number of searched times for cities

/**
 * Define helper functions
 */
const suggestDressingAdvice = (temp) => {
    let dressingAdvice = null
    switch (true) {
        case (temp < 0):
           dressingAdvice = 'You can pick heavy winter coat, gloves and a hat'
           break

        case (temp < 10):
            dressingAdvice = 'You can pick a jacket, a sweater, or a hoodie'
            break

        case (temp < 20):
            dressingAdvice = 'You can pick a light jacket, Long-sleeve shirts, or a cardigan'
            break

        case (temp < 25):
            dressingAdvice = 'You can pick a t-shirt or a light blouse'
            break

        case (temp < 30):
            dressingAdvice = 'Breathable clothes like cotton will be suitable'
            break

        case (temp < 35):
            dressingAdvice = 'It is better to choose loose, light clothes, and also use sunglasses or a hat'
            break

        default:
            dressingAdvice = 'Try to avoid dark colors. Remember to apply sunscreen and always stay hydrated'
            break
    }
    return dressingAdvice
}

/**
 * Define endpoints
 */
app.get('/weather/:city', (req, res)=>{
    const city = req.params.city.toLowerCase()
    let api = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`
    let dressingAdvice = null
    axios.get(api).then((response)=>{
        
        if(frequentCities[city]){ 
            frequentCities[city] ++
        }else{
            frequentCities[city] = 1
        }

        if(frequentCities[city] >= 3)
            dressingAdvice = 'Looks like you live in here, here is a dressing advice for you: ' + suggestDressingAdvice(response.data.main.feels_like)
        
        res.status(200).json({
            'City Name': city,
            'Current Temperature' : response.data.main.temp,
            'feels like' : response.data.main.feels_like,
            'Weather Condition' : response.data.weather[0].main,
            'More Details' : response.data.weather[0].description,
            'Humidity' : response.data.main.humidity,
            'Wind speed' : response.data.wind.speed,
            'Extra note' : dressingAdvice || 'No extra notes'
        })
    }).catch((err)=>{
        console.log(err.message)
        if(err.response){ //Check if the server respond with an error
            if(err.response.status === 404)
                res.status(404).json({error: 'City not Found'})
            if(err.response.status === 401)
                res.status(401).json({error: 'Service unavailable due to an API problem'})
        }else //In case the server doesn't reseive the request
            res.status(500).json({error: 'Service unavailable'})
    })
})

module.exports = app