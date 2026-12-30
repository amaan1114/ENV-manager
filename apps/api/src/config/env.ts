function required(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

export const env = {
  port: Number(process.env.PORT ?? 4000),
  appUrl: process.env.APP_URL ?? "http://localhost:3000",
  machineJwtSecret: required("MACHINE_JWT_SECRET"),
  kael: {
    issuer: process.env.KAEL_ISSUER ?? "https://api.kael.devclubxnst.com",
    clientId: required("KAEL_CLIENT_ID"),
    clientSecret: required("KAEL_CLIENT_SECRET"),
    redirectUri: required("KAEL_REDIRECT_URI"),
  },
};
