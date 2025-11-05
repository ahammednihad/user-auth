const authenticateUser = (req, res, next) => {
    const secret = req.headers['authorization'];
    if(secret === process.env.SECRET_KEY){
        next();// only if key matches next m/w is called
    }else{
        res.status(403).json({error : "Access denied. Invalid secret key."});
    }
}

module.exports = authenticateUser;