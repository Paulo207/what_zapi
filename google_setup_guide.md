
## 6. Como liberar para todos (Produção)
Para que outras pessoas possam fazer login sem que você precise cadastrar o e-mail delas manualmente:

1. Vá em **APIs & Services** > **OAuth consent screen**.
2. Abaixo de "Publishing status", clique no botão **PUBLISH APP**.
3. Confirme a ação.
4. O status mudará para "In production". Agora qualquer pessoa com uma conta Google pode fazer login.

*Nota: O Google pode mostrar uma tela de aviso "Google hasn't verified this app" até que você passe pelo processo de verificação oficial, mas o login funcionará clicando em "Advanced" > "Go to What-Zapi (unsafe)".*

## 7. Solução de Erros Comuns

### Erro: "The given origin is not allowed for the given client ID"

Se você ver esse erro no console do navegador (F12) ao tentar logar, significa que o endereço do seu site não está autorizado.

1.  Acesse o [Google Cloud Console](https://console.cloud.google.com/apis/credentials).
2.  Clique no nome do seu **OAuth 2.0 Web Client ID**.
3.  Procure a seção **Authorized JavaScript origins**.
4.  Clique em **ADD URI** e adicione:
    *   Sua URL da Vercel (ex: `https://what-zapi-nine.vercel.app`) - **Importante: sem a barra `/` no final**.
    *   Sua URL local (ex: `http://localhost:5173`) para testes no seu computador.
5.  Clique em **SAVE**.
6.  *Aguarde alguns minutos (pode levar até 1 hora) para as alterações propagarem.*

