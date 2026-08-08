export default eventHandler(async (event) => {
  const body = await readBody(event);
  const { name, productIds, description, image } = body;

  if (!name) {
    throw createError({
      statusCode: 400,
      statusMessage: "Name is not provided",
      message: "Name is required",
    });
  }

  const category = await prisma.category.create({
    data: {
      name,
      description,
      image,
      products: {
        connect: productIds?.map((id: string) => ({ id })),
      },
    },
  });

  setResponseStatus(event, 201);
  return {
    success: true,
    data: category,
  };
});
