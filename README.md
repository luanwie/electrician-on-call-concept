# Electrician On Call — Concept Prototype

Site estático multipágina reconstruído a partir de informações públicas observadas em `electricianoncall.com` em 20/07/2026.

> **Protótipo conceitual — não oficial.** Não publicar sem validação dos dados, autorização dos ativos e aprovação explícita.

## Stack

- HTML semântico gerado por Node.js
- CSS responsivo sem framework
- JavaScript progressivo para menu e formulário local
- Nenhuma coleta, backend, CRM, chat ou automação de contato

## Comandos

```bash
npm test
npm run build
npm run serve
```

Acesse `http://127.0.0.1:4173` após iniciar o servidor.

## Conversões

- Booking público publicado pela empresa
- Ligação `tel:` para `(214) 235-7251`
- SMS `sms:` para `(469) 754-8374`
- Formulário apenas demonstrativo: nenhuma informação é enviada

## Antes de publicar

1. confirmar razão social, endereço, horários, cobertura e licenças;
2. confirmar garantias, promoções, planos e financiamento;
3. obter fotografias e logotipo autorizados;
4. substituir `noindex` e revisar canonical/schema;
5. conectar formulário somente após política de privacidade e aprovação.
