import { Mail, Phone } from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-neutral-50 via-white to-neutral-50 border-t border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-12 md:gap-16 mb-12">
          {/* Logo e descrição */}
          <div className="flex flex-col items-center md:items-start">
            <img
              src="/images/generated-20image-20november-2023-2c-202025-20-205-50pm-20-282-29.png"
              alt="Josi Reis Logo"
              className="h-16 mb-6 object-contain"
            />
            <p className="text-muted-foreground text-center md:text-left leading-relaxed">
              Consultoria em Recursos Humanos para empresas que querem crescer com pessoas.
            </p>
          </div>

          {/* Navegação */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-bold text-foreground mb-6 text-lg">Navegação</h4>
            <ul className="space-y-3 text-center md:text-left">
              <li>
                <a href="#hero" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                  Início
                </a>
              </li>
              <li>
                <a href="#pain" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                  Desafios
                </a>
              </li>
              <li>
                <a href="#solutions" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                  Soluções
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#cta" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-bold text-foreground mb-6 text-lg">Conecte-se</h4>
            <div className="space-y-4">
              <a
                href="https://api.whatsapp.com/send/?phone=32999481713&text&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 justify-center md:justify-start text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone size={18} className="flex-shrink-0" />
                <span className="text-sm md:text-base font-medium">32 99948-1713</span>
              </a>
              <a
                href="mailto:josireis.rh@gmail.com"
                className="flex items-center gap-3 justify-center md:justify-start text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail size={18} className="flex-shrink-0" />
                <span className="text-sm md:text-base font-medium">josireis.rh@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-neutral-200 pt-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo repetido */}
            <img
              src="/images/generated-20image-20november-2023-2c-202025-20-205-50pm-20-282-29.png"
              alt="Josi Reis Logo"
              className="h-12 object-contain"
            />
            <p className="text-center md:text-right text-muted-foreground text-sm font-medium">
              © 2025 Josi Reis Consultoria. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
