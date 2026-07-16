function readRequiredEnv(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export const env = {
  supabaseUrl: readRequiredEnv("NEXT_PUBLIC_SUPABASE_URL"),
  supabaseAnonKey: readRequiredEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  openaiModel: process.env.OPENAI_MODEL ?? "gpt-5.6",
};
