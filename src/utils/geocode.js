
const request = require('request')
const geocode = (address, callback) => {
    const osurl = 'https://nominatim.openstreetmap.org/search?q=' + address + '&format=json' 
    //console.log('osurl=' + osurl)  
    request({ url: osurl, json:true, headers: {'User-Agent': 'my-node-app'}}, (error, {body}) => {
        //console.log('Response:' + response.body)
        if (error) {
            callback('Error:' + error, undefined)
        }
        else if (!body || body.length === 0){
            callback("Unable to find location ", undefined)
        } else {
            //console.log('GPS koordinatene for Trondheim er bredde:' + response.body[0].lat + ' og lengde:' + response.body[0].lon
            callback(undefined, {
                latitude: body[0].lat,
                longitude: body[0].lon,
                location: body[0].name

            })
        }
    
    

     }) 
}

module.exports = geocode
