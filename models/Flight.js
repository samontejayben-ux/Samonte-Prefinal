module.export = (sequelize,DataTypes) => {
 const Passenger = sequelize.define("Passenger", {
    flight_name:{
        type: DataTypes.STRING,
        allowNull:false,
    },
    departure: {
       
            type:DataTypes.STRING,
            allowNull:false,
        
    },
    arival:{
         type: DataTypes.STRING,
        allowNull:false,
    },
    departure_time:{
         type: DataTypes.DATE,
        allowNull:false,
    },
    arrival_time:{
         type: DataTypes.DATE,
        allowNull:false,
    },
    available_seats:{
         type: DataTypes.INT,
        allowNull:false,
    },
    price:{
         type: DataTypes.DECIMAL,
        allowNull:false,
    },


 });
 Flight.associate = (models) => {
    Flight.hasMany(models.Booking);
 }
 return Flight;

};