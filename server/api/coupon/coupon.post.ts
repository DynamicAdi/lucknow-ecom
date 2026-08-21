export default eventHandler(async (event) => {
  const body = await readBody(event);
  const {
    code,
    description,
    minimumSpend,
    maximumSpend,
    discount,
    isActive,
    validFrom,
    validTo,
  } = body;

  if (
    !code ||
    !description ||
    !minimumSpend ||
    !discount ||
    !validFrom ||
    !validTo
  ) {
    throw createError({
        statusCode: 400,
        message: "please fill all the fields.",
    })
  }
  
  const data = await prisma.coupon.create({
    data: {
      code,
      description,
      minimumSpend,
      maximumSpend,
      discount,
      isActive,
      validFrom,
      validTo,
    },
  });

  setResponseStatus(event, 201);
  return {
    success: true,
    data: data,
    message: "Coupon is created.",
  };
});
