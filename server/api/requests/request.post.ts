
export default eventHandler(async(event) => {
    const body = await readBody(event);
    const { userId, title, description, images } = body;

    if (!userId) {
        throw createError({
            message: "User ID is not provided.",
            statusCode: 400
        })
    }

        if (!title) {
        throw createError({
            message: "Title is not provided..",
            statusCode: 400
        })
    }

    const data = await prisma.productrequest.create({
        data: {
            userId, title, description, images
        }
    })
    setResponseStatus(event, 201)
    return {
        data: data,
        message: "Request submitted successfully!",
        success: true
    }
})