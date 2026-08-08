export default eventHandler(async (event) => {
  const body = await readBody(event);
  const { id, productId, quantity } = body;

  if (!id || !productId || !quantity) {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing required fields",
      message: "userId, productId, and quantity are required",
    });
  }
  const existingCart = await prisma.cart.findFirst({
    where: id,
    select: {
      quantity: true,
    },
  });

  if (quantity !== existingCart.quantity) {
    await prisma.cart.update({
      where: {
        id,
      },
      data: {
        productId,
        quantity,
      },
    });
  }

  setResponseStatus(event, 200);
  return {
    success: true,
  };
});
