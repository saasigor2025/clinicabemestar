"use client"

import { AlertCircle, TrendingDown, Users, Clock, FileText, AlertTriangle } from "lucide-react"

export default function PainSection() {
  const challenges = [
    {
      icon: TrendingDown,
      title: "Rotatividade constante",
      description: "Colaboradores indo embora frequentemente, interrompendo o crescimento da equipe",
    },
    {
      icon: Users,
      title: "Recrutamento desafiador",
      description: "Dificuldade em atrair e selecionar os profissionais certos para a empresa",
    },
    {
      icon: Clock,
      title: "Operações manuais e lentas",
      description: "Processos que não acompanham a velocidade necessária do negócio",
    },
    {
      icon: AlertTriangle,
      title: "Clima organizacional comprometido",
      description: "Desengajamento de equipes e queda de motivação e produtividade",
    },
    {
      icon: FileText,
      title: "Falta de padronização",
      description: "Processos inconsistentes sem conformidade legal e trabalhista adequada",
    },
    {
      icon: AlertCircle,
      title: "Gestão de lideranças fraca",
      description: "Conflitos internos, comunicação quebrada e redução de performance",
    },
  ]

  return (
    <section id="pain" className="relative py-24 overflow-hidden bg-gradient-to-br from-white via-accent/3 to-white">
      <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-accent/5 pointer-events-none" />
      <div className="absolute top-40 right-1/4 w-96 h-96 bg-accent/8 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center gap-4 mb-6">
            <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
              <AlertCircle className="w-7 h-7 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Desafios que sua empresa enfrenta</h2>
          </div>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Quando o RH não funciona bem, toda a organização sente o impacto. Reconheça os problemas e transforme-os em
            oportunidades.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {challenges.map((point, index) => {
            const Icon = point.icon
            return (
              <div
                key={index}
                className="group relative p-6 md:p-8 bg-white/90 backdrop-blur-sm border-2 border-neutral-200 rounded-2xl hover:shadow-xl hover:border-primary/40 transition-all duration-300 overflow-hidden hover:-translate-y-1"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 group-hover:bg-primary/10 transition-all" />

                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center mb-6 group-hover:from-primary/30 group-hover:to-accent/30 group-hover:shadow-md transition-all">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{point.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{point.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-16 p-8 md:p-12 bg-gradient-to-r from-primary/10 via-accent/8 to-primary/10 border-2 border-primary/30 rounded-3xl shadow-lg">
          <div className="flex gap-4 items-start">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-md">
              <span className="text-white font-bold text-xl">✓</span>
            </div>
            <div className="text-center md:text-left">
              <p className="text-lg md:text-xl font-semibold text-foreground leading-relaxed">
                <span className="text-primary font-bold">Aqui está a boa notícia:</span> Empresas com RH forte crescem
                mais, retêm talentos e criam um ambiente onde as pessoas querem estar. E é exatamente isso que a
                consultoria de Josi Reis entrega.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
