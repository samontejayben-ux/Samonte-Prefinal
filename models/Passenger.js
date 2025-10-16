module.export = (sequelize,DataTypes) => {
 const Passenger = sequelize.define("Passenger", {
    full_name:{
        type: DataTypes.STRING,
        allowNull:false,
    },
    status: {
        
            type:DataTypes.STRING,
            allowNull:false,
        
    },
    phone:{
         type: DataTypes.STRING,
        allowNull:false,
    }

 });
 Passenger.associate = (models) => {
    Passenger.hasMany(models.Booking);
 }
 return Passenger;

};