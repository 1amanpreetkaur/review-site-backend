module.exports = ({ env }) => ({
  connection: {
    client: 'sqlite',
    connection: {
      filename: './data.db',
    },
    useNullAsDefault: true,
  },
});
