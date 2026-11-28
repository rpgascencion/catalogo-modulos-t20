# Catálogo de Módulos Tormenta20

Site estático de referência dos módulos de Tormenta20 para Foundry VTT (`rpgascencion`), com páginas dedicadas para cada módulo (incluindo tema visual próprio para **As Relíquias do Apocalipse**) e central de reporte de erros com login, registro, comentários e upload de prints.

Configurado com `robots.txt`, `.nojekyll` e `<meta name="robots" content="noindex, nofollow">` para não aparecer em mecanismos de busca.

## Como ativar o Supabase (Login/Registro + Banco + Upload de Imagens)

Enquanto não estiver configurado, o site roda automaticamente em **Modo Demonstração Local** (salvo no navegador) para testes. Para ativar o banco real compartilhado entre todos os jogadores (plano gratuito do Supabase):

1. Crie um projeto gratuito em [supabase.com](https://supabase.com).
2. Abra **SQL Editor** no painel do Supabase, cole o conteúdo de [`supabase/schema.sql`](supabase/schema.sql) e clique em **Run**.
3. Para marcar seu e-mail como **Mestre (Admin)** (permite mudar o status dos erros para *Em análise* / *Corrigido* e moderar), rode no SQL Editor:
   ```sql
   insert into public.admin_users (email) values ('seu-email@exemplo.com');
   ```
4. (Opcional, recomendado para cadastro instantâneo) Em **Authentication → Providers → Email**, desmarque **Confirm email** se quiser que jogadores consigam criar conta e já publicar erros sem precisar confirmar e-mail.
5. Em **Project Settings → API**, copie a **Project URL** e a chave **`anon` `public`** e cole em [`assets/js/supabase-config.js`](assets/js/supabase-config.js).
6. Faça commit e push — o GitHub Pages atualiza automaticamente em ~30 segundos.
