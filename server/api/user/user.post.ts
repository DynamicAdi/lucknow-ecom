import bcrypt from "bcryptjs";

export default eventHandler(async (event) => {
    const body = await readBody(event);

    const {name, phone, email, username, password, loginMethod, role} = body;

    if (!name || !email || !username || !password) {
        throw createError({
            statusCode: 400,
            message: "Please provide all infomation first.",
            statusMessage: "Something non-nullable is missing. please provide all details"
        })
    }
    const existingUser = await prisma.user.findFirst({
        where: {
            OR: [
                { email },
                { username }
            ]
        }
    });

    if (existingUser) {
        throw createError({
            statusCode: 409,
            statusMessage: "Email or username already exists.",
            message: "Email or username already exists."
        });
    }
    const hash = await bcrypt.hash(password, 12)

    const user = await prisma.user.create({
        data: {
            name,
            email,
            username,
            password: hash,
            phone: phone ?? null,
            loginMethod,
            role
        },
        select: {
            id: true,
            name: true,
            email: true,
            username: true,
            phone: true,
            role: true
        }
    });

    setResponseStatus(event, 201);
    await setUserSession(event, {
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            username: user.username,
            phone: user.phone,
        }
    })
    return {
        success: true,
        data: user
    };
})