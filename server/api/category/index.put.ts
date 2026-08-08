export default eventHandler(async (event) => {
  const body = await readBody(event);
  const { id, name, productIds, description, image } = body;

  if (!id && !name) {
    throw createError({
      statusCode: 400,
      statusMessage: "Id or name is not provided",
      message: "Name or ID is required",
    });
  }

  const category = await prisma.category.update({
    where: {
        id: id as string
    },
    data: {
      name,
      description,
      image,
      products: {
        connect: productIds?.map((id: string) => ({ id })),
      },
    },
  });

  setResponseStatus(event, 200);
  return {
    success: true,
    data: category,
  };
});
