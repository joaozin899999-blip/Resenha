# Resenha

App de chat com voz, vídeo e compartilhamento de tela, no estilo Discord. Sem dependências: só precisa do Node 18+.

## Rodar

    node server.js
    # abre http://localhost:3000

Para os amigos entrarem de fora da sua rede, o navegador exige HTTPS para microfone e tela. Duas opções:

- Túnel rápido: `cloudflared tunnel --url http://localhost:3000` (ou ngrok). Mande o link https para a galera.
- HTTPS próprio: `SSL_KEY=chave.pem SSL_CERT=cert.pem PORT=443 node server.js`

Se alguém ficar sem áudio (rede restrita), adicione um servidor TURN:

    ICE_SERVERS='[{"urls":"stun:stun.l.google.com:19302"},{"urls":"turn:seu.turn:3478","username":"u","credential":"p"}]' node server.js

## O que tem

- Servidores com convite (código ou link), canais de texto e de voz, dono cria/exclui canais
- Voz em grupo (WebRTC), mutar, ensurdecer, indicador de quem está falando
- Compartilhar tela (com áudio quando o navegador permitir) e câmera, com destaque e tela cheia
- Soundboard sincronizado na sala de voz
- Chat: markdown básico, @menções, reações, editar e apagar, imagens (colar ou anexar), "digitando…"
- Comandos: /roll 2d6, /flip, /8ball, /poll "Pergunta" A | B, /me, /shrug, /tableflip
- XP e níveis por mensagem, notificações de não lidas e menções
- Dados salvos em data.json
