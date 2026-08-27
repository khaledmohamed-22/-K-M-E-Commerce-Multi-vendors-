const AuthService = require("../services/auth.service ");
const cookie = require("cookie-parser");
const httpTextMessages = require("../utils/httpTextMessages");

const Register = async (req, res) => {
  try {
    const user = await AuthService.registerService(req.body);
    console.log(user);

    res.json({ Status: httpTextMessages.SUCCESS, newUser: user });
  } catch (error) {
    res.json({ Status: httpTextMessages.ERROR, message: error.message });
  }
};

const Login = async (req, res) => {
  try {
    const userdata = await AuthService.loginService(req.body);

    const RefreshTokenValue = userdata.RefreshToken;
    res.cookie("jwt", RefreshTokenValue, {
      httpOnly: true,
    sameSite: 'None', secure: true,
      maxAge: 24 * 60 * 60 * 1000,
    })
    res.json({
      status: httpTextMessages.SUCCESS,
      Message: "login Successfully ",
      AccessToken: userdata.token,
    });
  } catch (error) {
    res.json({ status: httpTextMessages.FAIL, Message: error.message ,
      
    });
  }
};
module.exports = {
  Register,
  Login,
};
