export default function Footer() {
  const today = new Date();
  const year = today.getFullYear();
  const linkClass = "transition-colors duration-150 hover:text-white active:text-white/60";

  return (
    <footer className="px-8 py-4 text-sm flex shrink-0 flex-row justify-between w-full mobile:flex-col mobile:gap-1">
      <cite className="not-italic">
      Copyright &copy; {year}
      <a
        href="https://ohhicarlos.com"
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        {" "}
        Carlos R Andujar
      </a>
      </cite>
      
      
      <nav>        
        <a href="/contribute" className={linkClass}>
          Contribute
        </a>{" "}|{" "}
        <a href="/" className={linkClass}>
          About
        </a>{" "}
        |{" "}
        <a href="/roadmap" className={linkClass}>
          Roadmap
        </a>
      </nav>
    </footer>
  );
}
