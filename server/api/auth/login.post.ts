import bcrypt from "bcryptjs"

export default defineEventHandler(async (event) => {
  // 1. Check existing session
  const session = await getUserSession(event)

  if (session.user) {
    throw createError({
      statusCode: 409,
      statusMessage: "Already logged in",
      message: "User is already logged in.",
    })
  }

  // 2. Read request body
  const body = await readBody(event)

  const email = body?.email?.trim().toLowerCase()
  const pass = body?.pass

  // 3. Validate input
  if (!email || !pass) {
    throw createError({
      statusCode: 400,
      statusMessage: "Invalid request",
      message: "Email and password are required.",
    })
  }

  // 4. Find user
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
    select: {
      id: true,
      name: true,
      email: true,
      username: true,
      password: true,
      phone: true,
      role: true,
    },
  })

  // 5. Don't reveal whether the email exists
  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: "Authentication failed",
      message: "Invalid email or password.",
    })
  }

  // 6. Verify password
  const passwordValid = await bcrypt.compare(
    pass,
    user.password
  )

  if (!passwordValid) {
    throw createError({
      statusCode: 401,
      statusMessage: "Authentication failed",
      message: "Invalid email or password.",
    })
  }

  // 7. Create user session
  await setUserSession(event, {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      username: user.username,
      phone: user.phone,
      role: user.role,
    },
  })

  // 8. Return clean response
  return {
    success: true,
    message: "Login successful.",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      username: user.username,
      phone: user.phone,
      role: user.role,
    },
  }
})
