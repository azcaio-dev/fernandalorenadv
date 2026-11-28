# Fernanda Lóren — Landing page

Landing page responsiva em React + Vite, criada a partir da direção visual aprovada.

## Requisitos
- Node.js 18 ou superior
- npm

## Rodar localmente
```bash
npm install
npm run dev
```

## Gerar build
```bash
npm run build
npm run preview
```

## Personalização obrigatória antes de publicar
1. Abra `src/main.jsx`.
2. Preencha `WHATSAPP_NUMBER` com o número oficial do escritório, incluindo código do país e DDD, somente números. Exemplo de formato: `5581999999999`.
3. Revise os textos das áreas de atuação e confirme os serviços efetivamente oferecidos.
4. Atualize links de Instagram e demais canais oficiais.
5. Confirme endereço, horários e abrangência do atendimento antes de divulgar.
6. Revise a política de privacidade e a coleta de dados do formulário com o escritório.

## Imagens
- `public/fernanda-loren.jpg`: retrato enviado para a criação da página.
- `public/referencia-visual.png`: mockup de referência visual gerado durante o planejamento; não é usado na página.

## Estrutura
- `src/main.jsx`: componentes, conteúdo e interações.
- `src/styles.css`: identidade visual, layout e breakpoints mobile/desktop.
- `index.html`: metadados e fontes.

## Observações
O formulário abre uma conversa no WhatsApp após a configuração do número. Enquanto o número estiver vazio, ele informa que a configuração ainda precisa ser feita. Nenhum telefone, endereço, e-mail ou perfil social foi inventado.
