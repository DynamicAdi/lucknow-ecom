export default eventHandler(async (event) => {
  const body = await readBody(event);

  const { id, label, line1, line2, city, state, postalCode, country } =
    body;

  if (
    !id ||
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


  const existingAddr = await prisma.address.findFirst({
    where: {
        id: id
    }
  })

  const newAddr = await prisma.address.update({
    where: {
        id: id
    }, 
    data: {
      label: label || existingAddr?.label,
      line1: line1 || existingAddr?.line1,
      line2: line2 || existingAddr?.line2,
      city: city || existingAddr?.city,
      state: state || existingAddr?.state,
      postalCode: postalCode || existingAddr?.postalCode,
      country: country || existingAddr?.country,
    },
  });

  setResponseStatus(event, 200);
  return {
    success: true,
    data: newAddr
  }
});
