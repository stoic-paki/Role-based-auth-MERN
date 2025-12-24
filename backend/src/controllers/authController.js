import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken'

export const register = async (req, res) => {

  try {
    const { username, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, password: hashedPassword, role });
    await newUser.save();
    res
      .status(201)
      .json({ message: `User registered with username : ${username} ` });
    console.log("Register is here");
  } catch (error) {
    res.status(500).json({ message: "something went wrong" });
    console.error(error);
  }
};

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(404).json({ message: `user not found` });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      //status 400 because it is a client side error.
      return res.status(400).json({ message: `Invalid Credentials` });
    }

    const token = jwt.sign(
      // using _id whenever we update the mongodb database _id is automatically generated.
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      {expiresIn:  '1h'}
    );

    res.status(200).json({token})

  } catch (error) {
    res.status(500).json({ message: "something went wrong" });
    console.error(error);
  }
};
