module.export = (sequelize,DataTypes) => {
 const Passenger = sequelize.define("Passenger", {
    booking_date:{
        type: DataTypes.DATE,
        allowNull:false,
    },
    seat_number: {
        
            type:DataTypes.STRING,
            allowNull:false,
       
    },
    status:{
         type: DataTypes.STRING,
        allowNull:false,
    }

 });
 Booking.associate = (models) => {
Booking.belongsTo(models.Passenger);
Booking.belongsTo(models.Flight);
 }
 return Booking;

};
    
