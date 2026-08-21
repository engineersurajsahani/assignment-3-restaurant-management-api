const mongoose =require ('mongoose')
const restaurantsSchema = {

    name: { 
        type: String,
        required: true,
    },
    city: {
        type: String,
        required: true,
        
    },
    address: {
        type: String,
        required: true,
    },
    cuisine: {
        type: String,
        required: true,
    },
    rating:{
        type: Number,
        required: true,
    }

}
const Restaurants = mongoose.model('Restaurants', restaurantsSchema);    
module.exports = Restaurants;