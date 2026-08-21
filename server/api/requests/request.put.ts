
export default eventHandler(async(event) => {
    const body = await readBody(event);
    const { id, title, description, images } = body;

    if (!id) {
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

    const data = await prisma.productrequest.update({
        where: {
            id
        },
        data: {
        title, description, images
        }
    })
    setResponseStatus(event, 200)
    return {
        data: data,
        message: "Request submitted successfully!",
        success: true
    }
})