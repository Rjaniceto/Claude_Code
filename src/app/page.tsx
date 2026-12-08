import Link from "next/link";

const navLinks = [
  { href: "#", label: "Início" },
  { href: "#servicos", label: "Serviços" },
  { href: "#produtos", label: "Produtos" },
  { href: "#contato", label: "Contato" },
];

const servicos = [
  {
    title: "Banho e Tosa",
    description: "Cuidado completo com higiene e estética para seu pet.",
    icon: "🛁",
  },
  {
    title: "Consulta Veterinária",
    description: "Acompanhamento de saúde com profissionais qualificados.",
    icon: "🩺",
  },
  {
    title: "Pet Shop",
    description: "Ração, brinquedos e acessórios para todos os animais.",
    icon: "🐾",
  },
  {
    title: "Hotelzinho",
    description: "Hospedagem segura e carinhosa enquanto você viaja.",
    icon: "🏨",
  },
];

const produtos = [
  { name: "Ração Premium", price: "R$ 89,90" },
  { name: "Brinquedo Mordedor", price: "R$ 35,00" },
  { name: "Caminha Conforto", price: "R$ 149,00" },
  { name: "Coleira Ajustável", price: "R$ 42,50" },
];

const depoimentos = [
  {
    name: "Mariana Silva",
    text: "Levo meu cachorro sempre aqui, ele adora o banho e tosa! Recomendo demais.",
    rating: 5,
  },
  {
    name: "Carlos Mendes",
    text: "O atendimento veterinário foi excelente, muito atenciosos com meu gato.",
    rating: 5,
  },
];

export default function Home() {
  return (
    <div className="bg-background text-foreground transition-colors duration-300">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="#" className="flex items-center gap-2">
              <span className="text-2xl font-bold text-foreground">🐾</span>
              <span className="font-bold text-xl tracking-tight">PetShop</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="#contato"
                className="px-4 py-2 bg-primary text-background rounded-full text-sm font-medium hover:bg-primary-hover transition-colors"
              >
                Agendar
              </Link>
            </div>
            <button className="md:hidden text-foreground" aria-label="Menu">
              ☰
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Cuidado e carinho{" "}
                <br />
                para o seu melhor amigo
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
                Banho, tosa, consulta veterinária e tudo o seu pet precisa para
                viver feliz e saudável.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#servicos"
                  className="px-8 py-4 bg-primary text-background rounded-xl text-lg font-semibold hover:bg-primary-hover transition-colors"
                >
                  Conhecer nossos serviços
                </a>
                <a
                  href="#contato"
                  className="px-8 py-4 border border-border rounded-xl text-lg font-semibold hover:bg-muted transition-colors"
                >
                  Falar conosco
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 bg-primary/10 rounded-full flex items-center justify-center animate-pulse">
                  <span className="text-6xl">🐶</span>
                </div>
                <div className="absolute -inset-4 bg-primary/20 rounded-full blur-3xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Nossos serviços</h2>
            <p className="text-muted-foreground">Tudo para o bem-estar do seu pet</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicos.map((servico) => (
              <div
                key={servico.title}
                className="bg-background p-6 rounded-xl border border-border hover:border-primary transition-colors"
              >
                <div className="text-3xl mb-4">{servico.icon}</div>
                <h3 className="text-xl font-bold mb-2">{servico.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {servico.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Produtos */}
      <section id="produtos" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Produtos em destaque</h2>
            <p className="text-muted-foreground">Encontre tudo para o seu pet aqui</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {produtos.map((produto) => (
              <div
                key={produto.name}
                className="bg-background p-6 rounded-xl border border-border hover:border-primary transition-colors flex flex-col"
              >
                <div className="text-2xl mb-4">📦</div>
                <h3 className="text-lg font-bold mb-2">{produto.name}</h3>
                <p className="text-primary font-semibold mb-4">{produto.price}</p>
                <button className="mt-auto px-4 py-2 bg-primary text-background rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors w-full">
                  Comprar
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">O que dizem nossos clientes</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {depoimentos.map((depoimento) => (
              <div
                key={depoimento.name}
                className="bg-background p-6 rounded-xl border border-border"
              >
                <div className="flex items-center gap-1 mb-3 text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star}>
                      {star <= depoimento.rating ? "★" : "☆"}
                    </span>
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">{depoimento.text}</p>
                <p className="font-semibold text-sm">{depoimento.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rodapé */}
      <footer id="contato" className="py-12 border-t border-border bg-background/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🐾</span>
              <span className="font-bold text-lg">PetShop</span>
            </div>
            <div className="flex gap-4 text-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              © 2026 PetShop. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
