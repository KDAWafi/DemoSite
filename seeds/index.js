const mongoose = require('mongoose');
const cities = require('./cities');
const { places, descriptors } = require('./seedHelpers');
const Campground = require('../models/campground');

mongoose.connect('mongodb://localhost:27017/yelp-camp')

const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error:"))
db.once("open", () => {
    console.log("Database connected");
});

const sample = (array) => { //array is just a name, confused me for some reason
    return array[Math.floor(Math.random() * array.length)] // [ ] is the array
}

const seedDB = async () => {
    await Campground.deleteMany({});
    for (let i = 0; i < 50; i++) {
        const random1000 = Math.floor(Math.random() * 1000);
        const price = Math.floor(Math.random() * 30) + 5;
        const camp = new Campground({
            author: '61d4782f26ff88bf88be56ce',
            location: `${cities[random1000].city}, ${ cities[random1000].state }`,
            title: `${sample(descriptors)} ${sample(places)}`,
            description: 'Thats why ur shoes raggedy - thats why ur mama dead - *BOOM* - Dead as hell - *BOOM* - what shoes shes got on her casket?',
            price,
            geometry: {
                type: 'Point',
                coordinates: [
                    cities[random1000].longitude,
                    cities[random1000].latitude,
                ]
            },
            images: [
                {
                    url: 'https://res.cloudinary.com/drtrqcjlu/image/upload/v1642519939/YelpCamp/xa2pdy1i308tp5xmjvnl.jpg',
                    filename: 'YelpCamp/xa2pdy1i308tp5xmjvnl',
                },
                {
                    url: 'https://res.cloudinary.com/drtrqcjlu/image/upload/v1642519939/YelpCamp/w1rnqogztzycb5abkeef.png',
                    filename: 'YelpCamp/w1rnqogztzycb5abkeef',
                }
            ]
        })
        await camp.save();
    }
}

seedDB().then(() => {
    mongoose.connection.close();
})