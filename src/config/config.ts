import "dotenv/config";
export const JWT_ACCESS_EXPIRES_IN= Number(process.env.JWT_ACCESS_EXPIRES_IN) 
export const JWT_USER_ACCESS_SIGNUTURE=process.env.JWT_USER_ACCESS_SIGNUTURE
export const JWT_ADMIN_ACCESS_SIGNUTURE=process.env.JWT_ADMIN_ACCESS_SIGNUTURE
export const JWT_REFRESH_EXPIRES_IN=Number(process.env.JWT_REFRESH_EXPIRES_IN)
export const JWT_USER_REFRESH_SIGNUTURE=process.env.JWT_USER_REFRESH_SIGNUTURE
export const JWT_ADMIN_REFRESH_SIGNUTURE=process.env.JWT_ADMIN_REFRESH_SIGNUTURE
export const EMAIL_USER=process.env.EMAIL_USER
export const REDIS_URL=process.env.REDIS_URL!
export const EMAIL_PASS=process.env.EMAIL_PASS
export const DB_URL=process.env.DB_ATLAS!
export const REGION=process.env.REGION!
export const ACCESS_KEY=process.env.ACCESS_KEY! 
export const ACCESS_PASS=process.env.ACCESS_PASS! 
export const PUCKET=process.env.PUCKET!
export const OTP_TTL =Number(process.env.OTP_TTL)
export const OTP_BREAK =Number(process.env.OTP_BREAK)
export const OTP_MAX_TRY =Number(process.env.OTP_MAX_TRY)
