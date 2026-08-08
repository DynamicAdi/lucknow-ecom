export default eventHandler(async (event) => {
    const query = getQuery(event);
    const id = query.id || undefined;

    if (!id) {
        throw createError({
            statusCode: 400,
            statusMessage: "ratings ID NAHI diya hai..",
            message: "Behenchod, ratings id ko tere baap dega?"
        })
    }

    const ratings = await prisma.ratings.findUnique({
        where: {
            id: id as string
        }
    })
    
    if (!ratings) {
        throw createError({
            statusCode: 404,
            statusMessage: "ratings he nahi hai",
            message: "kya de rha hai..., hai he nahi ratings"
        })
    }

    const rate = await prisma.ratings.delete({
        where: {
            id: id as string
        }
    })

    setResponseStatus(event, 200);
    return {
        success: true,
        data: rate
    }
})