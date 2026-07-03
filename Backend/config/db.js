const mongoose = require( 'mongoose' )


const connectDB = async () =>
{
    try
    {
        const response = await mongoose.connect( process.env.MONGODB_URI );
        console.log( "MongoDb connected" );
    } catch ( error )
    {
        console.log( "MongoDb Is Not Connected", error );

    }
};

module.exports = connectDB;
