const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className=" px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-sm text-muted-foreground">&lt;miracle.michael /&gt;</span>
        <span className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Miracle Michael — Built with passion
        </span>
      </div>
    </footer>
  );
};

export default Footer;
