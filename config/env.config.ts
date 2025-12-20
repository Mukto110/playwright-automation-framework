export const ENV = {
    BASE_URL: process.env.BASE_URL!,
    ADMIN_USER: process.env.ORANGE_USERNAME!,
    ADMIN_PASS: process.env.ORANGE_PASSWORD!,
}

if (!ENV.BASE_URL) {
    throw new Error("ERROR: BASE_URL is not defined in .env file");
}