/**
 * Configuração do Supabase para Login/Registro, Banco de Erros e Upload de Imagens.
 *
 * Como ativar (leva ~2 minutos no plano gratuito do Supabase):
 * 1. Crie um projeto gratuito em https://supabase.com
 * 2. Execute o SQL de `supabase/schema.sql` no SQL Editor do projeto
 * 3. Em Project Settings → API, copie a Project URL e a chave `anon public`
 * 4. Cole abaixo (a chave `anon` é segura para ficar no frontend porque todas
 *    as tabelas usam Row Level Security) e faça commit/push.
 *
 * Enquanto URL e KEY estiverem vazios, o site opera automaticamente em
 * "Modo Demonstração Local" (salva no navegador) para você testar o fluxo todo.
 */
window.T20_SUPABASE_CONFIG = {
  url: "",       // Ex.: "https://seu-projeto.supabase.co"
  anonKey: "",   // Ex.: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  bucket: "bug-images",
  adminEmails: [
    // Opcional para destacar selo "Mestre" no front (a segurança real fica na tabela admin_users do SQL):
    // "seu-email@exemplo.com"
  ]
};
