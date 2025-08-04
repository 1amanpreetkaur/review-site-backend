module.exports = {
  routes: [
    {
      method: "GET",
      path: "/reviews",
      handler: "review.find",
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: "GET",
      path: "/reviews/:id",
      handler: "review.findOne",
      config: {
        policies: [],
        middlewares: [],
      },
    }
  ]
};
