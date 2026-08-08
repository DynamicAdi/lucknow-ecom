export default eventHandler(async (event) => {
  const body = await readBody(event);
  const { userId, productId, images, rate, review } = body;

  if (!userId || !productId || !rate) {
    throw createError({
      statusCode: 400,
      statusMessage: "Required fields are not provided",
      message: "User ID, Product ID, and Rating are required",
    });
  }

  const ratings = await prisma.ratings.create({
    data: {
        review,
        rate,
        images,
        userId,
        productId
      }
  });

  setResponseStatus(event, 201);
  return {
    success: true,
    data: ratings,
  };
});
