import jwt from "jsonwebtoken";

//  Generating the token
const generateToken = (id) => {
  let token = jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
  return token;                                   // it combine with id + secret key when we call the method..
};

export default generateToken;
