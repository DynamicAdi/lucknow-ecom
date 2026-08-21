import { P } from "vue-router/dist/index-BN0B0y8a.js";

export default eventHandler(async (event) => {
  const query = getQuery(event);
  const id = (query.id as string) || undefined;
  const amount = query.amount as number;

  const page = Math.max(Number(query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(query.limit) || 10, 1), 100);
  const skip = (page - 1) * limit;

  if (id) {
    const data = await prisma.coupon.findFirst({
      where: {
        id,
      }
    });
    if (!data.length) {
      throw createError({
        statusCode: 404,
        message: "Coupon is not available.",
      });
    }
    const today = new Date();
    const givenValid = new Date(data.validTo);

    if (!data.isActive) {
      throw createError({
        statusCode: 404,
        message: "Coupon code is not valid."
      })
    }
    if (givenValid < today) {
      return {
        success: true,
        messgae: `Coupon is expired.`
      }
    }
    if (data.minimumSpend > amount) {
      return {
        messgae: `Coupon can be applied only above ${data.minimumSpend}.`,
        success: true,
      };
    }
    if (amount > data.maximumSpend) {
      return {
        messgae: `Coupon can be applied only below ${data.maximumSpend}.`,
        success: true,
      };
    }

    return {
      data: data,
      messgae: "Valid Coupon",
      success: true,
    };
  }

  const data = await prisma.coupon.findMany({
    take: limit,
    skip,
  });
  return {
    data: data,
    messgae: "Full Data is being retrived.",
    success: true,
  };
});
