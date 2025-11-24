"use client"

import { TrendingUp, Zap, Smile, Lock, BarChart3, Sparkles } from "lucide-react"

export default function BenefitsSection() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Redução significativa de custos",
      description: "Menos rotatividade, contratações mais eficientes, processos que economizam recursos",
    },
    {
      icon: Zap,
      title: "Aumento imediato de produtividade",
      description: "Equipes mais engajadas e processos que funcionam, gerando resultados reais",
    },
    {
      icon: Smile,
      title: "Ambiente de trabalho saudável",
      description: "Comunicação clara, processos organizados e colaboradores satisfeitos",
    },
    {
      icon: BarChart3,
      title: "Liderança forte e capaz",
      description: "Gestores preparados que inspiram e desenvolvem suas equipes",
    },
    {
      icon: Sparkles,
      title: "Crescimento previsível e sustentável",
      description: "RH que acompanha a ambição de crescimento da empresa",
    },
    {
      icon: Lock,
      title: "Tranquilidade e segurança jurídica",
      description: "Processos conformes e proteção contra riscos trabalhistas",
    },
  ]

  return (
    <section
      id="benefits"
      className="relative py-24 overflow-hidden bg-gradient-to-br from-primary/5 via-white to-accent/5"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-primary/8 via-transparent to-accent/8 pointer-events-none" />
      <div className="absolute top-0 left-1/3 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      {/* Decorative shapes */}
      <div className="absolute top-20 right-10 w-24 h-24 border-2 border-primary/10 rounded-full" />
      <div className="absolute bottom-40 left-10 w-16 h-16 border-2 border-accent/10 rounded-lg rotate-45" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center gap-3 mb-6 px-6 py-3 bg-white/80 backdrop-blur-sm border border-primary/20 rounded-full">
            <Sparkles className="w-6 h-6 text-primary" />
            <h2 className="text-4xl font-bold text-foreground">Os resultados que você verá</h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Mudanças reais que impactam toda a empresa em pouco tempo
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className="group relative flex flex-col items-center text-center p-8 bg-white/80 backdrop-blur-sm border-2 border-neutral-200 rounded-2xl hover:border-primary/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/5 to-accent/5 rounded-bl-3xl group-hover:from-primary/10 group-hover:to-accent/10 transition-all" />

                <div className="relative w-20 h-20 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center mb-6 group-hover:from-primary/40 group-hover:to-accent/40 group-hover:shadow-lg transition-all">
                  <Icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
