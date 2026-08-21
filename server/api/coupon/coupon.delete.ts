export default eventHandler(async (event) => {
    const query = getQuery(event);
    const id = query.id as string || undefined;
    
    if (!id) {
        throw createError({
            message: "Teri aama degi ID yaa tere baap chor ke jayaga?",
            statusCode: 400,
            statusMessage: "ID is not provided."
        })
    }
    
    await prisma.coupon.delete({
        where: {
            id
        }
    })

    setResponseStatus(event, 200)
    return {
        message: "Coupon Deleted successfully...",
        success: true
    }
})