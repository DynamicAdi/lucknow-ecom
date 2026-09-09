import bcrypt from "bcryptjs";

export default eventHandler(async (event) => {
    const user = await getUserSession(event);
    const body = await readBody(event);
    
    if (user) {
        throw createError({
            statusCode: 409,
            statusMessage: "User is already logged in"
        })
    }

    const { email, pass } = body;
    
    const ExUser = await prisma.user.findFirst({
        where: {
            email
        }, 
        select: {
            id: true,
            name: true,
            email: true,
            username: true,
            password: true,
            phone: true,
            role: true
        }
    })

    if (!ExUser) {
        throw createError({
            statusCode: 404,
            statusMessage: "User is not found with this email."
        })
    }

    const isPasswordValid = await bcrypt.compare(pass, ExUser.password);

    if (!isPasswordValid) {
        throw createError({
            statusCode: 401,
            statusMessage: "Password is incorrect.",
            message: "Please provide correct password to login."
        })
    }

    await setUserSession(event, {
        user: {
            id: ExUser.id,
            name: ExUser.name,
            email: ExUser.email,
            role: ExUser.role,
            username: ExUser.username,
            phone: ExUser.phone,
        }
    })
    
    return {
        success: true
    }
})