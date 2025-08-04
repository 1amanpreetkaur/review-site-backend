module.exports = ({ env }) => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET', 'hTvpPb4LNj5WXxK6IIrwF3eebVyORUBo4WQ9Sv+9S/KmI/DQsixw9aqco/2hDKtXBWgJz7IbuqIw/kqWjfiPyA=='),
  },
  apiToken: {
    salt: env('API_TOKEN_SALT', '5wvRpkt4ll6GOpjDThDP/Q=='),
  },
  transfer: {
    token: {
      salt: env('TRANSFER_TOKEN_SALT', '2oHhzz4JHS6SFlF+B4Taeg=='),
    },
  },
  flags: {
    nps: env.bool('FLAG_NPS', true),
    promoteEE: env.bool('FLAG_PROMOTE_EE', true),
  },
});
