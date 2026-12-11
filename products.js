export const categories = [
  { id: 'gaiolas', name: 'Gaiolas entomológicas', description: 'Desenvolvimento e fabricação de gaiolas para criação de insetos.', icon: 'box' },
  { id: 'insetos', name: 'Criação de insetos', description: 'Soluções para criação de insetos em contextos de pesquisa e controle biológico.', icon: 'bug' },
  { id: 'acaros', name: 'Criação de ácaros', description: 'Soluções para criação de ácaros destinados ao controle biológico.', icon: 'scan' },
]

// Cadastre aqui apenas produtos com ficha aprovada pela Lab Creation.
// O formato e os campos opcionais estão no README.
export const products = []

export function getCategory(id) {
  return categories.find((category) => category.id === id)
}

export function productMetadata(product) {
  return { title: product.name + ' | Lab Creation', description: product.summary || product.description }
}
