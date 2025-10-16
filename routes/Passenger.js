const express = require("express");
const router = express.Router();

const { Passenger} = require("../models");

router.post("/new",async (req, res) => {
    try{
        const passenger = req.body;
        await Passenger.create(passenger);
        res.status(200).send({ Message:"Succesfully Created,"});
    } catch (error) {
       res
       .status(500)
       .send({ Message: "An error occured adding new student.", error});
    }
});

router.put("/", async (req, res) => {
    try {
    const ListOfPassenger = await Passenger.findAll();
    res.status(500).send({
        Message: "An error occured while retrieving passenger data.",
        error,

    });
    }
});