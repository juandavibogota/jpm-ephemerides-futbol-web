"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Trophy, Users } from "lucide-react"

interface Futbolista {
  id: number
  nombre: string
  apellido: string
  fechaNacimiento: string
  nacionalidad: string
  posicion: string
  equipoActual?: string
  logros: string[]
  activo: boolean
  edad: number
}

// Base de datos simulada de futbolistas famosos
const futbolistasDB: Futbolista[] = [
  {
    id: 1,
    nombre: "Lionel",
    apellido: "Messi",
    fechaNacimiento: "1987-06-24",
    nacionalidad: "Argentina",
    posicion: "Delantero",
    equipoActual: "Inter Miami",
    logros: ["8 Balones de Oro", "Copa del Mundo 2022", "4 Champions League"],
    activo: true,
    edad: 37,
  },
  {
    id: 2,
    nombre: "Cristiano",
    apellido: "Ronaldo",
    fechaNacimiento: "1985-02-05",
    nacionalidad: "Portugal",
    posicion: "Delantero",
    equipoActual: "Al Nassr",
    logros: ["5 Balones de Oro", "5 Champions League", "Eurocopa 2016"],
    activo: true,
    edad: 39,
  },
  {
    id: 3,
    nombre: "Diego",
    apellido: "Maradona",
    fechaNacimiento: "1960-10-30",
    nacionalidad: "Argentina",
    posicion: "Mediocampista",
    logros: ["Copa del Mundo 1986", "2 Serie A", "Copa UEFA"],
    activo: false,
    edad: 60,
  },
  {
    id: 4,
    nombre: "Pelé",
    apellido: "",
    fechaNacimiento: "1940-10-23",
    nacionalidad: "Brasil",
    posicion: "Delantero",
    logros: ["3 Copas del Mundo", "Rey del Fútbol", "1000+ goles"],
    activo: false,
    edad: 82,
  },
  {
    id: 5,
    nombre: "Kylian",
    apellido: "Mbappé",
    fechaNacimiento: "1998-12-20",
    nacionalidad: "Francia",
    posicion: "Delantero",
    equipoActual: "Real Madrid",
    logros: ["Copa del Mundo 2018", "4 Ligue 1", "Bota de Oro"],
    activo: true,
    edad: 25,
  },
  {
    id: 6,
    nombre: "Erling",
    apellido: "Haaland",
    fechaNacimiento: "2000-07-21",
    nacionalidad: "Noruega",
    posicion: "Delantero",
    equipoActual: "Manchester City",
    logros: ["Premier League", "Champions League", "Bota de Oro"],
    activo: true,
    edad: 24,
  },
  {
    id: 7,
    nombre: "Neymar",
    apellido: "Jr.",
    fechaNacimiento: "1992-02-05",
    nacionalidad: "Brasil",
    posicion: "Delantero",
    equipoActual: "Al Hilal",
    logros: ["Champions League", "Copa América", "Juegos Olímpicos"],
    activo: true,
    edad: 32,
  },
  {
    id: 8,
    nombre: "Luka",
    apellido: "Modrić",
    fechaNacimiento: "1985-09-09",
    nacionalidad: "Croacia",
    posicion: "Mediocampista",
    equipoActual: "Real Madrid",
    logros: ["Balón de Oro 2018", "5 Champions League", "Mundial Rusia 2018"],
    activo: true,
    edad: 39,
  },
]

export default function EfemeridesPage() {
  const [fechaActual, setFechaActual] = useState<string>("")
  const [cumpleaneros, setCumpleaneros] = useState<Futbolista[]>([])

  useEffect(() => {
    const hoy = new Date()
    const fechaFormateada = hoy.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    setFechaActual(fechaFormateada)

    // Filtrar futbolistas que cumplen años hoy
    const mesHoy = hoy.getMonth() + 1
    const diaHoy = hoy.getDate()

    const futbolistasCumpleaneros = futbolistasDB.filter((futbolista) => {
      const fechaNac = new Date(futbolista.fechaNacimiento)
      return fechaNac.getMonth() + 1 === mesHoy && fechaNac.getDate() === diaHoy
    })

    setCumpleaneros(futbolistasCumpleaneros)
  }, [])

  const calcularEdad = (fechaNacimiento: string): number => {
    const hoy = new Date()
    const nacimiento = new Date(fechaNacimiento)
    let edad = hoy.getFullYear() - nacimiento.getFullYear()
    const mesActual = hoy.getMonth()
    const mesNacimiento = nacimiento.getMonth()

    if (mesActual < mesNacimiento || (mesActual === mesNacimiento && hoy.getDate() < nacimiento.getDate())) {
      edad--
    }

    return edad
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header con tema de estadio */}
      <header className="stadium-field py-8 px-4 text-center border-b-2 border-primary/20">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trophy className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">Efemérides Futbolísticas</h1>
            <Trophy className="h-8 w-8 text-primary" />
          </div>
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Calendar className="h-5 w-5" />
            <p className="text-lg capitalize">{fechaActual}</p>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {cumpleaneros.length > 0 ? (
          <>
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Users className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-semibold text-foreground">¡Hoy cumplen años!</h2>
              </div>
              <p className="text-muted-foreground">
                {cumpleaneros.length} {cumpleaneros.length === 1 ? "futbolista celebra" : "futbolistas celebran"} su
                cumpleaños
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cumpleaneros.map((futbolista) => (
                <Card key={futbolista.id} className="player-card">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl text-balance">
                          {futbolista.nombre} {futbolista.apellido}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                          {futbolista.nacionalidad} • {futbolista.posicion}
                        </p>
                      </div>
                      <Badge className="birthday-badge text-xs">{calcularEdad(futbolista.fechaNacimiento)} años</Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {futbolista.equipoActual && (
                      <div>
                        <p className="text-sm font-medium text-foreground">Equipo actual:</p>
                        <p className="text-sm text-muted-foreground">{futbolista.equipoActual}</p>
                      </div>
                    )}

                    <div>
                      <p className="text-sm font-medium text-foreground mb-2">Principales logros:</p>
                      <div className="flex flex-wrap gap-1">
                        {futbolista.logros.slice(0, 3).map((logro, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {logro}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-border">
                      <Badge variant={futbolista.activo ? "default" : "outline"} className="text-xs">
                        {futbolista.activo ? "Activo" : "Retirado"}
                      </Badge>
                      <p className="text-xs text-muted-foreground">
                        Nació: {new Date(futbolista.fechaNacimiento).toLocaleDateString("es-ES")}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-foreground mb-2">No hay cumpleaños hoy</h2>
              <p className="text-muted-foreground text-balance">
                Ningún futbolista famoso de nuestra base de datos cumple años hoy. ¡Vuelve mañana para ver si hay
                celebraciones!
              </p>
            </div>
          </div>
        )}

        {/* Información adicional */}
        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">Sobre las Efemérides Futbolísticas</h3>
              <p className="text-sm text-muted-foreground text-balance">
                Esta aplicación muestra automáticamente los futbolistas profesionales que cumplen años en la fecha
                actual. Incluye tanto jugadores activos como leyendas retiradas del fútbol mundial.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer con tema de estadio */}
      <footer className="stadium-field mt-16 py-6 border-t-2 border-primary/20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="mb-4">
            <p className="text-sm font-medium text-foreground mb-2">Creado por:</p>
            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <span className="red-accent font-medium">Juan Pablo</span>
              <span className="text-primary">•</span>
              <span className="red-accent font-medium">José Martín</span>
              <span className="text-primary">•</span>
              <span className="red-accent font-medium">Gaby</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Efemérides Futbolísticas • Celebrando las leyendas del fútbol</p>
        </div>
      </footer>
    </div>
  )
}
