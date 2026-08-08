export default eventHandler(async (event) => {
  const body = await readBody(event);
  const {id, images, rate, review } = body;

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: "Required fields are not provided",
      message: " ID, and Rating are required",
    });
  }

  const ratings = await prisma.ratings.update({
    where: {
        id
    },
    data: {
        review,
        rate,
        images
      }
  });

  setResponseStatus(event, 200);
  return {
    success: true,
    data: ratings,
  };
});
