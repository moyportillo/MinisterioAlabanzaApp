import { Link } from "react-router-dom"
import { useState } from "react"

const Header = () => {
    const [open, setOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="px-10 flex h-20 items-center justify-between">
                {/* Desktop Menu */}
                <nav className="hidden md:flex items-center space-x-6 text-lg">
                    <Link to="/home" className="text-foreground/80 hover:text-foreground transition-colors">
                        Inicio
                    </Link>
                    <Link to="/prestamos" className="text-foreground/80 hover:text-foreground transition-colors">
                        Préstamos
                    </Link>
                    <Link to="/bienes-raices" className="text-foreground/80 hover:text-foreground transition-colors">
                        Bienes Raíces
                    </Link>
                    <Link to="/nosotros" className="text-foreground/80 hover:text-foreground transition-colors">
                        Nosotros
                    </Link>
                </nav>

                {/* Mobile Menu Button */}
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="md:hidden border-t bg-background">
                    <nav className="flex flex-col space-y-4 p-4">
                        <Link
                            to="/home"
                            onClick={() => setOpen(false)}
                            className="text-foreground/80 hover:text-foreground"
                        >
                            Inicio
                        </Link>
                        <Link
                            to="/prestamos"
                            onClick={() => setOpen(false)}
                            className="text-foreground/80 hover:text-foreground"
                        >
                            Préstamos
                        </Link>
                        <Link
                            to="/bienes-raices"
                            onClick={() => setOpen(false)}
                            className="text-foreground/80 hover:text-foreground"
                        >
                            Bienes Raíces
                        </Link>
                        <Link
                            to="/nosotros"
                            onClick={() => setOpen(false)}
                            className="text-foreground/80 hover:text-foreground"
                        >
                            Nosotros
                        </Link>
                            <Link
                                to="/contacto"
                                onClick={() => setOpen(false)}
                                className="text-foreground/80 hover:text-foreground"
                            >
                                Contacto
                            </Link>
                    </nav>
                </div>
            )}
        </header>
    )
}

export default Header
