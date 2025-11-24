"use client"

import { CheckCircle, Briefcase, Users, Target, Zap, Shield, GitBranch } from "lucide-react"

export default function SolutionsSection() {
  const services = [
    {
      icon: CheckCircle,
      title: "Diagnóstico Estratégico",
      description:
        "Avaliação completa dos processos de RH, identificação de oportunidades e mapa claro do caminho a seguir",
    },
    {
      icon: Zap,
      title: "Otimização de Processos",
      description: "Redesenho de onboarding, recrutamento, avaliações, comunicação e gestão do conhecimento",
    },
    {
      icon: Target,
      title: "Recrutamento de Impacto",
      description: "Metodologia assertiva para contratar os profissionais que realmente fazem diferença na empresa",
    },
    {
      icon: Users,
      title: "Desenvolvimento de Líderes",
      description: "Programas que transformam gestores em líderes que inspiram, motivam e entregam resultados",
    },
    {
      icon: Briefcase,
      title: "Cultura e Clima Organizacional",
      description: "Construção de ambientes saudáveis, engajados e alinhados à missão e valores da empresa",
    },
    {
      icon: Shield,
      title: "Segurança e Conformidade",
      description: "Garantia de processos dentro das normas trabalhistas e proteção contra riscos legais",
    },
    {
      icon: GitBranch,
      title: "Estruturação de RH",
      description: "Construção de um setor de RH sólido e estratégico do zero",
    },
  ]

  return (
    <section id="solutions" className="relative py-24 overflow-hidden bg-gradient-to-br from-neutral-50 to-white">
      <div className="absolute inset-0 bg-gradient-to-l from-primary/5 via-transparent to-primary/5 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Briefcase className="w-6 h-6 text-primary" />
            <h2 className="text-4xl font-bold text-foreground">O que você vai alcançar</h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Soluções personalizadas desenhadas especificamente para sua empresa — sem fórmulas genéricas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((solution, index) => {
            const Icon = solution.icon
            return (
              <div
                key={index}
                className="group relative p-8 bg-white border border-neutral-200 rounded-xl hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-accent/10 rounded-bl-3xl -z-0" />

                <div className="relative z-10">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4 group-hover:shadow-lg transition-all">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">{solution.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{solution.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
