/**
 * Configuração do Supabase para Login/Registro sem e-mail (só Usuário + Senha),
 * Banco de Erros e Upload de Imagens.
 *
 * Como ativar (leva ~2 minutos no plano gratuito do Supabase):
 * 1. Crie um projeto gratuito em https://supabase.com
 * 2. Em Authentication → Providers → Email, DESMARQUE "Confirm email"
 *    (obrigatório para login apenas com usuário + senha sem e-mail real)
 * 3. Execute o SQL de `supabase/schema.sql` no SQL Editor do projeto
 *    (ele já pré-autoriza o usuário `rpgascencion` como Administrador/Mestre)
 * 4. Em Project Settings → API, copie a Project URL e a chave `anon public`
 * 5. Cole abaixo e faça commit/push.
 * 6. Abra o site, clique em "Criar Conta", digite usuário `rpgascencion` e
 *    escolha sua senha pessoal — você já entrará automaticamente como Mestre (Admin)!
 */
window.T20_SUPABASE_CONFIG = {
  url: "",       // Ex.: "https://seu-projeto.supabase.co"
  anonKey: "",   // Ex.: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  bucket: "bug-images",
  adminUsernames: [
    "rpgascencion"
  ]
};
