//
// Goal: Create a reusable function for getting the forecast
//
// 1. Setup the "forecast" function in utils/forecast.js
// 2. Require the function in app.js and call it as shown below
// 3. The forecast function should have three potential calls to callback:
//    - Low level error, pass string for error
//    - Coordinate error, pass string for error
//    - Success, pass forecast string for data (same format as from before)

const request = require('request')

const forecast = (lat, lon , callback) => {
    const url = 'https://api.weatherstack.com/current?access_key=c8a6530105bb83927f5941c72ae51566&query=' + lat + ',' + lon + '&units=f'
    request({ url, json:true}, (error, {body}) => {
        if (error){
            callback('Error=' + error, undefined)
        }   else if(body.error) {
            callback('Unable to find location', undefined)
        } else {
            callback(undefined,'The current temperature is ' + body.current.temperature + ' and it feels like ' + body.current.feelslike + '. The humidity is ' + body.current.humidity)
            //console.log(data.current)
        }
    })
}

module.exports = forecast

//forecast(-75.7088, 44.1545, (error, data) => {
//  console.log('Error', error)
//  console.log('Data', data)
//})