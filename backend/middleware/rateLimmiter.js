import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
  try {
    //here we are not using ip address we re just checking and limiting the user by a limited requests
    const { success } = await ratelimit.limit("my-rate-limit");

    if (!success) {
      return res.status(429).json({
        message: "Too many requests, please try again later.",
      });
    }

    next();
  } catch (error) {
    console.log("Rate limit error", error);
    next(error);
  }
};

export default rateLimiter;
