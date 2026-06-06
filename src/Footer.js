export default function Footer() {
  const today = new Date();
  const year = today.getFullYear();

  return (
    <footer className="absolute bottom-0 right-0 border-neutral-03/20 px-4 py-3 text-sm">
      <div>
        Copyright &copy; {year}{" "}
        <nav>
        <a
          href="http://www.horchataclub.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-white"
        >
          Horchata Club
        </a>{" "}
        |{" "}
        <a href="/" className="underline hover:text-white">
          Contribute
        </a>
        </nav>        
      </div>
    </footer>
  );
}
