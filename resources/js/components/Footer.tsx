export default function Footer() {
    return (
        <footer className="border-t border-border/70 py-8">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-5 text-sm md:text-lg text-muted-foreground">
                <p>
                    © {new Date().getFullYear()} Hermon Haileyesus
                </p>

                <div className="flex gap-5 text-primary">
                    <a
                        href="https://github.com/Hermon-Haileyesus"
                        target="_blank"
                        rel="noopener noreferrer"
                        className=" transition-colors hover:text-foreground"
                    >
                        GitHub
                    </a>

                    <a
                        href="https://hermon-portfolio.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-foreground"
                    >
                        Portfolio
                    </a>
                </div>
            </div>
        </footer>
    );
}
