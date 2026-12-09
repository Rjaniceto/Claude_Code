import Link from "next/link";

const services = [
  {
    title: "Banho e Tosa",
    description:
      "Banho completo com produtos específicos para cada tipo de pelagem e tosa na tesoura ou máquina, do jeitinho que seu pet merece.",
  },
  {
    title: "Consulta Veterinária",
    description:
      "Atendimento clínico com veterinários experientes para check-ups, vacinas e cuidados com a saúde do seu cão ou gato.",
  },
  {
    title: "Pet Shop",
    description:
      "Ração, acessórios, brinquedos e tudo o que seu companheiro precisa, com as melhores marcas do mercado.",
  },
  {
    title: "Hotelzinho",
    description:
      "Hospedagem segura e carinhosa para o seu pet enquanto você viaja, com espaço amplo e cuidados 24 horas.",
  },
];

const products = [
  {
    name: "Ração Premium Cães Adultos",
    price: "R$ 149,90",
  },
  {
    name: "Caminha Orthopédica Pet",
    price: "R$ 219,90",
  },
  {
    name: "Kit de Brinquedos Naturais",
    price: "R$ 59,90",
  },
  {
    name: "Antipulgas e Carrapatos",
    price: "R$ 89,90",
  },
];

const testimonials = [
  {
    name: "Mariana Souza",
    text: "Levo minha cadela no hotelzinho sempre que viajo e ela volta sempre feliz e bem cuidada. Recomendo de olhos fechados!",
  },
  {
    name: "Carlos Lima",
    text: "O banho e tosa fica impecável. Meu shih tzu sai cheiroso e tranquilo, adora a equipe do PetShop Feliz Aula.",
  },
];

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              href="#"
              className="flex items-center gap-2 font-semibold tracking-tight"
            >
              <span className="text-xl">🐾</span>
              PetShop Feliz Aula
            </Link>
            <div className="hidden md:flex items-center gap-6 font-medium text-sm">
              <Link href="#servicos" className="hover:text-foreground/70 transition">
                Serviços
              </Link>
              <Link href="#produtos" className="hover:text-foreground/70 transition">
                Produtos
              </Link>
              <Link href="#depoimentos" className="hover:text-foreground/70 transition">
                Depoimentos
              </Link>
              <Link href="#contato" className="hover:text-foreground/70 transition">
                Contato
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight">
            O carinho que seu pet merece
          </h1>
          <p className="mt-6 text-lg text-foreground/80 max-w-xl mx-auto">
            Banho e tosa, consulta veterinária, pet shop e hotelzinho com o
            melhor atendimento da região. Seu companheiro em boas patas.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#servicos"
              className="inline-flex items-center justify-center rounded-lg bg-foreground px-8 py-3 text-sm font-semibold text-background shadow hover:bg-foreground/90 transition"
            >
              Conhecer nossos serviços
            </a>
            <a
              href="#contato"
              className="inline-flex items-center justify-center rounded-lg border border-foreground/20 bg-background px-8 py-3 text-sm font-semibold hover:bg-background/50 transition"
            >
              Falar conosco
            </a>
          </div>
        </div>
      </section>

      <section id="servicos" className="py-20 px-4 sm:px-6 lg:px-8 bg-background/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight">Nossos serviços</h2>
            <p className="mt-4 text-lg text-foreground/70">
              Tudo o que o seu companheiro precisa em um só lugar.
            </p>
          </div>
          <ul className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <li key={service.title} className="p-6 rounded-xl border bg-background">
                <h3 className="text-xl font-semibold">{service.title}</h3>
                <p className="mt-3 text-foreground/70 leading-relaxed">
                  {service.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="produtos" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight">Produtos em destaque</h2>
            <p className="mt-4 text-lg text-foreground/70">
              Ração, acessórios e muito mais para o dia a dia do seu pet.
            </p>
          </div>
          <ul className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <li key={product.name} className="p-6 rounded-xl border bg-background flex flex-col">
                <div className="flex-1 mb-4 rounded-lg border p-4 text-center text-foreground/50">
                  🛒
                </div>
                <h3 className="text-sm font-semibold leading-tight">
                  {product.name}
                </h3>
                <p className="mt-auto text-sm font-medium">{product.price}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="depoimentos" className="py-20 px-4 sm:px-6 lg:px-8 bg-background/50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight">O que dizem os tutores</h2>
          </div>
          <ul className="space-y-8">
            {testimonials.map((t) => (
              <li key={t.name} className="p-6 rounded-xl border bg-background">
                <p className="text-lg leading-relaxed text-foreground/90">
                  &ldquo;{t.text}&rdquo;
                </p>
                <p className="mt-4 text-sm font-medium">— {t.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer id="contato" className="mt-auto py-12 px-4 sm:px-6 lg:px-8 border-t">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-xl">🐾</span>
            <span className="font-semibold tracking-tight">PetShop Feliz Aula</span>
          </div>
          <p className="text-foreground/60">
            Atendimento todos os dias. Agende banho e tosa ou consulta
            veterinária pelo WhatsApp.
          </p>
          <div className="flex items-center gap-4 text-foreground/60">
            <span>📞 (11) 99999-0000</span>
            <span>✉️ contato@petshopfelizaula.com.br</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
