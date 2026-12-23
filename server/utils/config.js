const config = {
  development: {
    port: process.env.DEV_PORT || 3000,
    database: {
      name: process.env.DB_DEV_DATABASE,
      username: process.env.DB_DEV_USERNAME,
      password: process.env.DB_DEV_PASSWORD,
      host: process.env.DB_DEV_HOST,
      port: process.env.DB_DEV_PORT,
    },
    api_base_url: process.env.API_BASE_URL_DEV,
    jwt_secret_key: process.env.JWT_SECRET_KEY_DEV,
    x_client_id: process.env.CASHFREE_API_ID_TEST,
    x_client_secret: process.env.CASHFREE_SECRET_KEY_TEST,
    gemini_api_key: process.env.GEMINI_API_KEY_TEST,
    brevo_api_key: process.env.BREVO_API_KEY,
    aws_access_key_id: process.env.AWS_ACCESS_KEY_ID,
    aws_secret_access_key: process.env.AWS_SECRET_ACCESS_KEY,
  },
  production: {
    port: process.env.PROD_PORT || 8080,
    database: {
      name: process.env.DB_PROD_DATABASE,
      username: process.env.DB_PROD_USERNAME,
      password: process.env.DB_PROD_PASSWORD,
      host: process.env.DB_PROD_HOST,
      port: process.env.DB_PROD_PORT,
    },
    api_base_url: process.env.API_BASE_URL_PROD,
    jwt_secret_key: process.env.JWT_SECRET_KEY_PROD,
    x_client_id: process.env.CASHFREE_API_ID_PROD,
    x_client_secret: process.env.CASHFREE_SECRET_KEY_PROD,
    gemini_api_key: process.env.GEMINI_API_KEY_PROD,
    brevo_api_key: process.env.BREVO_API_KEY,
    aws_access_key_id: process.env.AWS_ACCESS_KEY_ID,
    aws_secret_access_key: process.env.AWS_SECRET_ACCESS_KEY,
  },
};

module.exports = process.env.NODE_ENV === 'production' ? config.production : config.development;
