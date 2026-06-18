const express = require("express");
const { z } = require("zod");

const app = express();
app.use(express.json());

const db = {
    users: [],
    movies: [
        {
            id: 1,
            title: "Inception",
            genre: "Sci-Fi",
            duration: 148,
            shows: [
                {
                    showId: 101,
                    time: "10:00 AM",
                    pricePerSeat: 200,
                    availableSeats: 50
                },
                {
                    showId: 102,
                    time: "2:00 PM",
                    pricePerSeat: 250,
                    availableSeats: 50
                },
                {
                    showId: 103,
                    time: "6:00 PM",
                    pricePerSeat: 300,
                    availableSeats: 50
                }
            ]
        },
        {
            id: 2,
            title: "The Dark Knight",
            genre: "Action",
            duration: 152,
            shows: [
                {
                    showId: 201,
                    time: "11:00 AM",
                    pricePerSeat: 200,
                    availableSeats: 50
                },
                {
                    showId: 202,
                    time: "3:00 PM",
                    pricePerSeat: 250,
                    availableSeats: 50
                },
                {
                    showId: 203,
                    time: "7:00 PM",
                    pricePerSeat: 300,
                    availableSeats: 50
                }
            ]
        },
        {
            id: 3,
            title: "Interstellar",
            genre: "Sci-Fi",
            duration: 169,
            shows: [
                {
                    showId: 301,
                    time: "12:00 PM",
                    pricePerSeat: 250,
                    availableSeats: 50
                },
                {
                    showId: 302,
                    time: "5:00 PM",
                    pricePerSeat: 300,
                    availableSeats: 50
                }
            ]
        }
    ]
};

let bookingIdCounter = 1001;

const signupSchema = z.object({
    username: z.string(),
    password: z.string(),
    email: z.string().email()
});

const signinSchema = z.object({
    username: z.string(),
    password: z.string()
});

const bookingSchema = z.object({
    movieId: z.number(),
    showId: z.number(),
    seats: z.number().positive()
});

app.post("/signup", (req, res) => {

    const result = signupSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Invalid data"
        });
    }


    const {username, password, email} = req.body;

    const existingUser = db.users.find(
        user => user.email === email
    );

    if (existingUser) {
        return res.status(400).json({
            success: false,
            message: "Email already exists"
        });
    }

    const user = {
        id: db.users.length + 1,
        username,
        password,
        email,
        token: null,
        bookings: []
    };

    db.users.push(user);

    res.status(201).json({
        success: true,
        message: "User created successfully",
        userId: user.id
    });
});

app.post("/signin",(req,res)=>{
    const result=signinSchema.safeParse(req.body);

    if(!result.success){
        return res.status(400).json({
            success:false,
            message:"invalid data"
        });
    }

    const {username,password}=req.body;

    const user=db.users.find(
        u=>u.username===username&&
        u.password===password
    );

    if (!user){
        return res.status(401).json({
            success:false,
            message:"invalid username or password"
        });
    }
    const token=Math.random().toString();

    user.token=token;

    res.status(200).json({
        success:true,
        message:"sigin successfull",
        token:token
    });

});

app.get("/movies",(req,res)=>{
    res.status(200).json({
        success:true,
        movies:db.movies
    });
});
app.listen(3000);

app.get("/movies/:movieId",(req,res)=>{
    const movieId=Number(req.params.movieId);

    const movie=db.movies.find(
        movie=>movie.id===movieId
    );

    if(!movie){
        return res.status(404).json({
            success:false,
            message:"movie not found"
        });
    }
    res.status(200).json({
        success:true,
        movie
    });
});
