"use client"

import Image from "next/image"
import { Users, Award, Sparkles, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

export default function WorkshopGallery() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      src: "/images/foto-201.jpeg",
      alt: "Workshop com equipe completa",
      title: "Workshop Corporativo",
      subtitle: "Capacitação de lideranças",
    },
    {
      src: "/images/foto-202.jpeg",
      alt: "Palestra no SEBRAE",
      title: "Palestra SEBRAE",
      subtitle: "Gestão de pessoas para pequenas empresas",
    },
    {
      src: "/images/foto-203.jpeg",
      alt: "Treinamento in-company",
      title: "Treinamento In-Company",
      subtitle: "Desenvolvimento de equipes de alta performance",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section id="experiencia" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background decorativo */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background to-primary/5 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-sm md:text-base font-semibold text-primary tracking-wide">EXPERIÊNCIA EM AÇÃO</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-foreground text-balance">
            Transformando Equipes em Todo o Brasil
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Palestras, treinamentos e consultorias presenciais que desenvolvem pessoas e revolucionam empresas
          </p>
        </div>

        {/* Stats badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 max-w-3xl mx-auto">
          <div className="flex items-center gap-4 p-6 bg-white/80 backdrop-blur-sm border border-primary/20 rounded-2xl shadow-lg hover:shadow-xl transition-all">
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
              <Users className="w-7 h-7 text-white" />
            </div>
            <div className="text-left">
              <div className="text-3xl font-bold text-foreground">500+</div>
              <div className="text-sm text-muted-foreground">Empresas capacitadas</div>
            </div>
          </div>

          <div className="flex items-center gap-4 p-6 bg-white/80 backdrop-blur-sm border border-primary/20 rounded-2xl shadow-lg hover:shadow-xl transition-all">
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
              <Award className="w-7 h-7 text-white" />
            </div>
            <div className="text-left">
              <div className="text-3xl font-bold text-foreground">15</div>
              <div className="text-sm text-muted-foreground">Anos de experiência</div>
            </div>
          </div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border-2 border-primary/20 shadow-2xl">
            <Image
              src={slides[currentSlide].src || "/placeholder.svg"}
              alt={slides[currentSlide].alt}
              fill
              className="object-cover"
            />

            {/* Overlay com informações */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent">
              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-xl md:text-2xl font-bold mb-2">{slides[currentSlide].title}</p>
                <p className="text-sm md:text-base text-white/90">{slides[currentSlide].subtitle}</p>
              </div>
            </div>

            {/* Botões de navegação */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all shadow-lg hover:scale-110"
              aria-label="Slide anterior"
            >
              <ChevronLeft className="w-6 h-6 text-foreground" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all shadow-lg hover:scale-110"
              aria-label="Próximo slide"
            >
              <ChevronRight className="w-6 h-6 text-foreground" />
            </button>
          </div>

          {/* Indicadores de slides */}
          <div className="flex justify-center gap-3 mt-6">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Ir para slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
