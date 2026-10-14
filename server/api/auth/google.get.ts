function generateRandomUsername(name: string): string {
  const base = name.toLowerCase().replace(/[^a-z0-9]/g, "") || "user";
  return `${base}${Math.floor(Math.random() * 10000)}`;
}

async function createUniqueUsername(name: string): Promise<string> {
  for (let i = 0; i < 5; i++) {
    const candidate = generateRandomUsername(name);
    const taken = await prisma.user.findUnique({ where: { username: candidate } });
    if (!taken) return candidate;
  }
  return `${generateRandomUsername(name)}${Date.now()}`;
}

const userSelect = {
  id: true,
  name: true,
  email: true,
  username: true,
  phone: true,
  role: true,
} as const;

export default defineOAuthGoogleEventHandler({
  config: {
    scope: ["openid", "email", "profile"],
  },

  async onSuccess(event, { user }) {
    if (!user.email || !user.email_verified) {
      return sendRedirect(event, "/login?error=email_not_verified");
    }

    let dbUser = await prisma.user.findUnique({
      where: { email: user.email },
      select: userSelect,
    });

    if (!dbUser) {
      dbUser = await prisma.user.create({
        data: {
          name: user.name,
          email: user.email,
          password: "",
          username: await createUniqueUsername(user.name ?? user.email.split("@")[0]),
          phone: null,
          loginMethod: "GOOGLE",
        },
        select: userSelect,
      });
    }

    await setUserSession(event, {
      user: {
        id: dbUser.id,
        name: dbUser.name,
        email: dbUser.email,
        username: dbUser.username,
        phone: dbUser.phone,
        role: dbUser.role,
      },
    });

    return sendRedirect(event, "/");
  },

  onError(event, error) {
    console.error("Google auth error:", error);
    return sendRedirect(event, "/login?error=google_failed");
  },
});