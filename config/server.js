module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  app: {
    keys: env.array('APP_KEYS', ['D4iZngtjpwJjYORcgQoYxYH7MU1gylRvj+PJsIvYmhU=', 'iBeUYHNI2Gk/MUzT6kdJARpo3XuP22M0eLuIEIoIBSU=']),
  },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
});
