import { company, companyAddress } from '../config/company.js'

export const greeting = 'Olá, Lab Creation! Conheci a empresa pelo site e gostaria de saber mais sobre os produtos.'

export function whatsappLink(message = greeting) {
  return 'https://wa.me/' + company.whatsapp + '?text=' + encodeURIComponent(message)
}

export function productQuoteLink(name) {
  return whatsappLink('Olá, Lab Creation! Conheci o produto ' + name + ' pelo site e gostaria de solicitar mais informações e um orçamento.')
}

export function categoryQuoteLink(name) {
  return whatsappLink('Olá, Lab Creation! Gostaria de saber mais sobre a linha de ' + name.toLocaleLowerCase('pt-BR') + ' e solicitar um orçamento.')
}

export const mapsLink = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(companyAddress)

export function quoteMessage(values) {
  return [
    'Olá, Lab Creation! Gostaria de solicitar um orçamento pelo site.',
    '',
    'Nome: ' + values.name,
    'Empresa ou instituição: ' + (values.organization || '—'),
    'Produto de interesse: ' + values.product,
    'Quantidade: ' + (values.quantity || '—'),
    'Cidade/UF: ' + values.city + '/' + values.state,
    'Informações adicionais: ' + values.message,
  ].join('\n')
}
