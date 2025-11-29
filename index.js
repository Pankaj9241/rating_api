const express = require("express");
const db = require("./db");
const app = express();

app.use(express.json());

app.get("/rating", (req, res) => {
    db.query("SELECT * FROM rating", (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Database Error", error: err });
        }

        res.status(200).json({
            message: "Data fetched successfully",
            data: result
        });
    });
});
app.post("/ratting", (req, res) => {
    const data=req.body;
    db.query("insert  into rating set ?",data,(error,result)=>{

        if(error) error;
        res.send(result)
    })

})

app.listen(5000, () => {
    console.log("Server is running ");
});




// const express = require("express");
// const db = require("./db");
// const app = express();

// app.use(express.json());


// app.get("/rating", (req, res) => {
//     db.query("SELECT * FROM rating", (err, result) => {
//         if (err) {
//             return res.status(500).json({ message: "Database Error", error: err });
//         }

//         res.status(200).json({
//             message: "Data fetched successfully",
//             data: result
//         });
//     });
// });


// app.post("/rating", (req, res) => {
//     const data = req.body;

//     db.query("INSERT INTO rating SET ?", data, (error, result) => {
//         if (error) {
//             return res.status(500).json({
//                 message: "Data not inserted",
//                 error: error
//             });
//         }

//         res.status(201).json({
//             message: "Rating added successfully",
//             insertedId: result.insertId
//         });
//     });
// });


// app.listen(5000, () => {
//     console.log("Server is running on port 5000");
// });
