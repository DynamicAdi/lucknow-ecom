export default eventHandler(async(event) => {
  const query = getQuery(event);
  const id = (query.id as string) || undefined;
  const userId = (query.userId as string) || undefined;

  const page = Math.max(Number(query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(query.limit) || 10, 1), 100);
  const skip = (page - 1) * limit;

  if (userId) {
    const data = await prisma.productrequest.findMany({
        where: {
            userId
        }
    })
    if (data.length <= 0) {
        throw createError({
            statusCode: 404,
            message: "No Request has been made by you."
        })
    }
    setResponseStatus(event, 200)
    return {
        success: true,
        data: data
    }
  }

  if (id) {
        const data = await prisma.productrequest.findMany({
        where: {
            id
        }
    })
    if (data.length <= 0) {
        throw createError({
            statusCode: 404,
            message: "No Request found by this ID."
        })
    }
    setResponseStatus(event, 200)
    return {
        success: true,
        data: data
    }
  }

  const fullData = prisma.productrequest.findMany({
    skip,
    take: limit,
    orderBy: {
        id: "asc"
    }
  })

  return {
    data: fullData,
    success: true
  }
})