import User from '../models/userModel.js'
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import createError from '../utils/createError.js';


export const register = async (req, res, next)=> {
    try {

        // const hash = bcrypt.hashSync(req.body)

        const hash = bcrypt.hashSync(req.body.password, 5);

        const newUser = new User({...req.body, password: hash})

        // const newUser = new User({
        //     username: 'test',
        //     email: 'test@test.com',
        //     password: 'test',
        //     country: 'test'
        // })
        await newUser.save()
        res.status(201).send('User has been created successfully')
    }
    catch (error) {
        // res.status(500).send('Something went wrong')
        next(error);
    }
}


// import User from '../models/userModel.js';

// export const registerUser = async (req, res) => {
//   try {
//     const newUser = new User({
//       username: 'test',
//       email: 'test@test.com',
//       password: 'test',
//       country: 'test'
//     });

//     await newUser.save();
//     res.status(201).send('User has been created successfully');
//   } catch (error) {
//     res.status(500).send('Something went wrong');
//   }
// };


export const login = async (req, res, next) => {
    
    try {
        const user = await User.findOne({username: req.body.username})

        // const err = new Error();
        // err.status = 404;
        // err.message = "User does not exist"

        if(!user) return next(createError(404, "user does not exist"));



        // if(!user){
        //     return res.status(404).send("user not found")
        // }

        const isCorrect = bcrypt.compareSync(req.body.password, user.password);
        if(!isCorrect) return next(createError(404, "wrong password and username"));

        
        const token = jwt.sign({
            id: user._id,
            isSeller: user.isSeller
        }, process.env.JWT_SECRET)

        const {password, ...info} =user._doc
        res.cookie("accessToken",token).status(200).send(info)

    }
    catch (error) {
        // res.status(500).send(error.message)
        next(error);
    }
}



