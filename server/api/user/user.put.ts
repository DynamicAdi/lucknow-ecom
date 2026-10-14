import bcrypt from "bcryptjs";

export default eventHandler(async (event) => {
    const body = await readBody(event);

    const {id, name, phone, email, username, password, role} = body;
    let hash;
    if (!email) {
        throw createError({
            statusCode: 400,
            message: "Please provide all infomation first.",
            statusMessage: "Something non-nullable is missing. please provide all details"
        })
    }
    const existingUser = await prisma.user.findFirst({
        where: {
            OR: [
                {id: id},
                {email: email}
            ]
        }
    });

    if (password) {
        hash = await bcrypt.hash(password, 12)
    }

    const user = await prisma.user.update({
        where: {
            id: id || existingUser?.id
        },
        data: {
            name: name || existingUser?.name,
            email: email || existingUser?.email,
            username: username || existingUser?.username,
            password: hash || existingUser?.password,
            phone: phone ?? existingUser?.phone,
            role: role || existingUser?.role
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

    setResponseStatus(event, 200);

    return {
        success: true,
        data: user
    };
})