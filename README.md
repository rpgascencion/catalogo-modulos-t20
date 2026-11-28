# Catálogo de Módulos Tormenta20

Site estático de referência dos módulos de Tormenta20 para Foundry VTT (`rpgascencion`), com páginas dedicadas para cada módulo (incluindo tema visual próprio para **As Relíquias do Apocalipse**) e central de reporte de erros com login/registro **sem e-mail** (apenas usuário + senha), comentários e upload de prints.

Configurado com `robots.txt`, `.nojekyll` e `<meta name="robots" content="noindex, nofollow">` para não aparecer em mecanismos de busca.

## Como ativar o Supabase (Login sem e-mail + Banco + Upload de Imagens)

Enquanto não estiver configurado, o site roda automaticamente em **Modo Demonstração Local** (salvo no navegador) com a conta de administrador local `rpgascencion` pronta para testes. Para ativar o banco real compartilhado entre todos os jogadores (plano gratuito do Supabase):

1. Crie um projeto gratuito em [supabase.com](https://supabase.com).
2. Em **Authentication → Providers → Email**, **desmarque "Confirm email"** (obrigatório para cadastro apenas com usuário e senha, sem e-mail real).
3. Abra **SQL Editor**, cole o conteúdo de [`supabase/schema.sql`](supabase/schema.sql) e clique em **Run**. Ele já pré-autoriza o usuário `rpgascencion` como **Mestre (Admin)**.
4. Em **Project Settings → API**, copie a **Project URL** e a chave **`anon` `public`** e cole em [`assets/js/supabase-config.js`](assets/js/supabase-config.js).
5. Faça commit e push. No site, clique em **Criar Conta**, cadastre o usuário **`rpgascencion`** com sua senha pessoal — sua conta já nascerá como **Mestre (Admin)** e ninguém mais poderá registrar esse usuário!
