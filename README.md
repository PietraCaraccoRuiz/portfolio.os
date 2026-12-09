# Portfólio

## Desenvolvimento

Instale as dependências com `npm install` e execute `npm run dev`. Para gerar a versão de produção, use `npm run build`.

## Google Analytics e Tag Manager

O site carrega o contêiner do Google Tag Manager `GTM-5CLMTS2L` em `index.html`. A função `trackEvent(nome, parametros)`, em `src/services/analytics.js`, encaminha eventos para `window.gtag` quando a função está disponível. O contêiner precisa ter uma Google tag configurada para enviar os eventos à propriedade GA4 desejada; a presença do contêiner, por si só, não confirma essa configuração.

O hook `useSectionTracking`, em `src/hook/useSectionTracking.js`, observa cada seção. Ao entrar na tela com a aba ativa, envia uma vez por montagem o evento de visualização correspondente:

| Seção | Evento |
| --- | --- |
| Início | `inicio_view` |
| Sobre | `sobre_view` |
| Projetos | `projetos_view` |
| Depoimento | `depoimento_view` |
| Painel de projetos | `painel_projetos_view` |
| Processo | `processo_view` |
| Stack | `stack_view` |

O hook também envia `section_engagement` com `section_name` e `duration_ms`. A duração é medida com `performance.now()` enquanto qualquer parte da seção está visível e a aba está ativa. Cada intervalo é enviado quando a seção sai da tela, a aba fica oculta ou a página é encerrada; ao retornar, começa um novo intervalo. A soma de `duration_ms` por seção representa o tempo observado, não necessariamente atenção do visitante. Se várias seções estiverem visíveis ao mesmo tempo, seus tempos podem se sobrepor. O envio no fechamento da página depende do navegador e da configuração da tag e não é garantido.

O cabeçalho também envia `vamos_conversar_click` ao clicar em **Vamos conversar**. Eventos como `page_view`, `session_start`, `scroll` e `user_engagement` dependem da configuração de coleta do GA4 e do Tag Manager.

Para validar, publique a versão atual, abra o site e use o Tag Assistant e o relatório **Tempo real** ou **DebugView** do GA4. Navegue pelas seções e confira os eventos e parâmetros. Para analisar `section_name` ou `duration_ms` em relatórios personalizados, configure as definições personalizadas correspondentes no GA4. Relatórios comuns podem demorar para processar os dados.
