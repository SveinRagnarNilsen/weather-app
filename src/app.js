const path = require('path')
const express = require('express')
const geocode = require('./utils/geocode')
const forecast = require('./utils/forecast')
const hbs = require('hbs')

//Define paths for Express config
const publicDirectoryPath = path.join(__dirname,'../public')
const viewsPath = path.join(__dirname,'../templates/views')
const partialsPath = path.join(__dirname,'../templates/partials')


const app = express()

// Set up handlebars engine and views location
app.set('view engine', 'hbs')
app.set('views', viewsPath)
hbs.registerPartials(partialsPath)


// Set up static directory to server
app.use(express.static(publicDirectoryPath))



app.get('/help',  (req, res) => {
    res.render('help', {
        title: 'Help',
        name: 'Svein',
        message: 'Do you need help?'
    })
})

app.get('/about',  (req, res) => {
    res.render('about', {
        title: 'About Me',
        name: 'Svein'
    } )
})

app.get('/', (req,res) => {
    res.render('index', {
        title: 'Weather App',
        name: 'Svein'
    })
})

app.get('/products', (req,res) => {
    console.log(req.query)
    if(!req.query.search){
        res.send({
            error: 'You must provide a search term'
        })
    } else {
        res.send( {
            products: []
    })}
})

app.get('/weather',  (req, res) => {
    if(!req.query.address){
        return res.send({
            error: 'An address must be provided'
        })
    }

    geocode(req.query.address, (error, {latitude, longitude, location} = {}) => {
        if (error) {
            return res.send({
                error: error
            })
        }

        forecast(latitude, longitude, (error, forecastdata) => {
            if (error) {
                return res.send({
                error: error
                })
            }
            res.send({
                forecast: forecastdata,
                location:location,
                address: req.query.address
            })
            console.log(location)
            console.log(forecastdata)
        })

    })

//    res.send({
//        forecast: 'Nice weather',
//        location: 'Sarpsborg',
//        address: req.query.address
 //   })
})

app.get('/help*',  (req, res) => {
    res.render('handler404', {
        title: 'Help',
        name: 'Svein',
        message: 'Help article not found'
    })
})

//app.get('/help/*',  (req, res) => {
//    res.send('help article not found')
//})

app.get('*',  (req, res) => {
    res.render('handler404', {
        title: 'Help',
        name: 'Svein',
        message: 'Page not found'
    })
})

//app.get('*', (req,res) => {
//    res.send('My 404 page')
//})

app.listen(3000, () => {
    console.log('Server is up on port 3000')
})