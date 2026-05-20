import React from "react";

export const FooterComponent: React.FC = () => {
    return (
        <footer className="py-12 bg-blue-950 text-gray-400 px-8">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">

                <div className="flex flex-col items-left md:items-start">
                    <ul className="text-sm text-left italic space-y-2">
                        <li className="pl-8">Sabados - 9:00 am - 12:00 pm</li>
                    </ul>
                </div>

            </div>
            <p className="text-center mt-10 text-gray-200 text-sm">
                © 2026 Avanza S. de RL. Todos los derechos reservados.
            </p>
        </footer>
    );
};
