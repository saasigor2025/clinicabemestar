"use client"
import { TrendingUp, Users, Target, Zap, ArrowRight, Sparkles, BarChart3, Award } from "lucide-react"
import Image from "next/image"

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-8 md:pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 pointer-events-none" />
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/8 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/8 rounded-full blur-3xl" />

      {/* Decorative elements */}
      <div className="absolute top-40 left-10 w-20 h-20 border-2 border-primary/20 rounded-lg rotate-12" />
      <div className="absolute bottom-40 right-20 w-16 h-16 border-2 border-accent/20 rounded-full" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16 w-full">
          {/* Conteúdo - lado esquerdo no desktop */}
          <div className="space-y-6 md:space-y-8 w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="text-sm md:text-base font-semibold text-primary tracking-wide">
                CONSULTORIA ESTRATÉGICA EM RH
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight text-balance">
              Transforme sua Gestão de Pessoas
            </h1>

            <p className="text-xl md:text-2xl text-primary/80 font-semibold text-balance">
              Alcance resultados reais na sua empresa com consultoria estratégica especializada
            </p>

            <div className="flex items-start gap-4 p-6 bg-white/60 backdrop-blur-sm border border-primary/20 rounded-2xl w-full">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <p className="text-base md:text-lg text-foreground leading-relaxed text-left">
                Processos engessados, alta rotatividade e falhas de comunicação interna estão custando caro para o seu
                negócio. Com uma consultoria especializada, sua empresa evolui com rapidez, eficiência e segurança.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full md:w-auto">
              <a
                href="https://api.whatsapp.com/send/?phone=32999481713&text&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-r from-primary to-accent text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all hover:scale-105 hover:gap-4"
              >
                Quero melhorar meu RH agora
                <ArrowRight className="w-6 h-6 transition-all" />
              </a>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <Award className="w-6 h-6 text-primary" />
              <span className="text-sm md:text-base text-muted-foreground font-medium">
                15 anos transformando empresas através de RH estratégico
              </span>
            </div>
          </div>

          {/* Foto - lado direito no desktop */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <div className="relative w-full max-w-md">
              <div className="relative aspect-square rounded-3xl overflow-hidden border-4 border-primary/20 shadow-2xl">
                <Image
                  src="/images/whatsapp-20image-202025-11-23-20at-2018.jpeg"
                  alt="Josi Reis - Consultora de Recursos Humanos"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full blur-2xl opacity-50" />
              <div className="absolute -top-6 -left-6 w-20 h-20 bg-gradient-to-br from-accent to-primary rounded-full blur-2xl opacity-50" />
            </div>
          </div>
        </div>

        {/* Cards de benefícios - abaixo do conteúdo */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pt-12 md:pt-16 w-full max-w-4xl">
          <div className="group relative p-6 rounded-2xl bg-white border-2 border-primary/20 hover:border-primary/40 hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rounded-bl-3xl" />
            <div className="relative flex flex-col items-center gap-3">
              <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                <TrendingUp className="w-7 h-7 text-primary" />
              </div>
              <span className="text-sm md:text-base font-bold text-foreground">Crescimento Acelerado</span>
            </div>
          </div>

          <div className="group relative p-6 rounded-2xl bg-white border-2 border-primary/20 hover:border-primary/40 hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-16 h-16 bg-accent/10 rounded-bl-3xl" />
            <div className="relative flex flex-col items-center gap-3">
              <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                <Users className="w-7 h-7 text-primary" />
              </div>
              <span className="text-sm md:text-base font-bold text-foreground">Time Engajado</span>
            </div>
          </div>

          <div className="group relative p-6 rounded-2xl bg-white border-2 border-primary/20 hover:border-primary/40 hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rounded-bl-3xl" />
            <div className="relative flex flex-col items-center gap-3">
              <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <span className="text-sm md:text-base font-bold text-foreground">Metas Atingidas</span>
            </div>
          </div>

          <div className="group relative p-6 rounded-2xl bg-white border-2 border-primary/20 hover:border-primary/40 hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-16 h-16 bg-accent/10 rounded-bl-3xl" />
            <div className="relative flex flex-col items-center gap-3">
              <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                <Zap className="w-7 h-7 text-primary" />
              </div>
              <span className="text-sm md:text-base font-bold text-foreground">Alta Eficiência</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
