export default eventHandler(async (event) => {
  const query = getQuery(event);
  const id = query.id || undefined;

  if (!id && typeof id === "string") {
    throw createError({
      statusCode: 400,
      statusMessage: "aakaal ke andhe USER ID or ADDRESS ID de..",
    });
  }

    await prisma.address.delete({
      where: {
        id,
      },
    });
    setResponseStatus(event, 200);
    return {
        success: true,
        message: "Uda diya sala..."
    }
});
