export default eventHandler(async (event) => {
  const body = await readBody(event);

  const { userId, label, line1, line2, city, state, postalCode, country } =
    body;

  if (
    !userId ||
    !label ||
    !line1 ||
    !city ||
    !state ||
    !postalCode ||
    !country
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: "Sahab, sari details to do?",
      message: "Please check all details before sending...",
    });
  }

  const newAddr = await prisma.address.create({
    data: {
      userId,
      label,
      line1,
      line2,
      city,
      state,
      postalCode,
      country,
    },
  });

  setResponseStatus(event, 201);
  return {
    success: true,
    data: newAddr
  }
});
