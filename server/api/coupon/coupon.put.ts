export default eventHandler(async (event) => {
  const body = await readBody(event);
  const {
    id,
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

  const existing = await prisma.coupon.findFirst({
    where: {
        id
    }
  })

  const data = await prisma.coupon.update({
    where: {id},
    data: {
      code: code || existing.code,
      description: description || existing.description,
      minimumSpend: minimumSpend || existing.minimumSpend,
      maximumSpend: maximumSpend || existing.maximumSpend,
      discount: discount || existing.discount,
      isActive: isActive || existing.isActive,
      validFrom: validFrom || existing.validFrom,
      validTo: validTo || existing.validTo,
    },
  });

  setResponseStatus(event, 200);
  return {
    success: true,
    data: data,
    message: "Coupon is updated.",
  };
});
