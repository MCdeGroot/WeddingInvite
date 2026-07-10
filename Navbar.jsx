const navLinkStyle = {
  fontFamily: "'Cormorant Garamond', serif",
  fontWeight: 500,
  fontSize: 16,
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  color: '#3f4b3d',
};

export default function Navbar({ logoFont, links }) {
  return (
    <nav
      id="euc-nav"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        gap: 40,
        padding: '24px 48px',
        boxSizing: 'border-box',
      }}
    >
      <a
        href="#"
        aria-label="Home"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 60,
          height: 60,
          border: '2px solid #6b7a66',
          borderRadius: '50%',
          flex: 'none',
          textDecoration: 'none',
          fontWeight: 700,
          overflow: 'visible',
        }}
      >
        <span style={{ fontFamily: logoFont, fontSize: 16, lineHeight: 1, color: '#3f4b3d' }}>M&amp;M</span>
      </a>
      <div className="navlinks" style={{ display: 'flex', alignItems: 'center', gap: 38 }}>
        {links.map((link) => (
          <a key={link.href} className="navlink" href={link.href} style={navLinkStyle}>
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
