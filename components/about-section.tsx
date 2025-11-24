"use client"

import { Star, Award } from "lucide-react"

export default function AboutSection() {
  const expertise = [
    "Estruturação de RH",
    "Recrutamento e seleção",
    "Desenvolvimento de equipes",
    "Desenvolvimento de lideranças",
    "Gestão comportamental",
    "Cultura e clima organizacional",
    "Implantação de processos",
  ]

  return (
    <section id="about" className="relative py-24 overflow-hidden bg-gradient-to-b from-white to-neutral-50">
      <div className="absolute inset-0 bg-gradient-to-b from-accent/8 via-transparent to-primary/8 pointer-events-none" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Photo */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl transform translate-x-4 translate-y-4" />
              <img
                src="/images/1739209741619.jpg"
                alt="Josi Reis"
                className="relative w-64 h-80 object-cover rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-full opacity-20 blur-3xl" />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-5 h-5 text-primary" />
                <p className="text-sm font-semibold text-primary uppercase tracking-wider">Sobre a Profissional</p>
              </div>
              <h2 className="text-4xl font-bold text-foreground mb-4">Josi Reis — Especialista em RH</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Com 15 anos de experiência atuando em gestão de pessoas, recrutamento e desenvolvimento organizacional,
                Josi já ajudou dezenas de empresas a transformarem seus resultados através de um RH mais estratégico,
                humano e eficiente.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">Especialista em:</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {expertise.map((skill, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-muted-foreground">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-primary/5 border border-primary/20 rounded-xl">
              <p className="text-foreground font-semibold text-center">
                Profissional reconhecida pelo atendimento próximo, soluções personalizadas e resultados consistentes,
                traz um olhar técnico, humano e estratégico.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
