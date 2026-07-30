export default eventHandler(async (event) => {
  const query = getQuery(event);
  const userId = query.userId || undefined;
  const id = query.id || undefined;

  if (!id || !userId) {
    throw createError({
      statusCode: 400,
      statusMessage: "aakaal ke andhe USER ID or ADDRESS ID de..",
    });
  }

  if (id) {
    const address = await prisma.address.findUnique({
      where: {
        id,
      },
    });
    setResponseStatus(event, 200);
    return {
      success: true,
      data: address,
    };
  }

  if (userId) {
    const address = await prisma.address.findMany({
      where: {
        userId,
      },
    });
    setResponseStatus(event, 200);
    return {
      success: true,
      data: address,
    };
  }
});
