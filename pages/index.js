export default function Home() {
    return (
      <div style={{ fontFamily: 'sans-serif', padding: '40px', lineHeight: '1.6' }}>
        {/* Hero Section */}
        <header style={{ 
          backgroundColor: '#0070f3', 
          color: 'white', 
          padding: '60px 20px', 
          textAlign: 'center',
          borderRadius: '8px' 
        }}>
          <h1 style={{ fontSize: '3rem' }}>Welcome to My Site</h1>
          <p style={{ fontSize: '1.2rem' }}>Building something cool with Next.js and Vercel.</p>
        </header>
  
        {/* Text Area / Content */}
        <main style={{ marginTop: '40px', maxWidth: '800px', margin: '40px auto' }}>
          <h2>About This Project</h2>
          <p>
            This is a live preview of my personal site. I'm viewing this locally 
            right now, but soon it will be hosted on a public URL!
          </p>
          <textarea 
            placeholder="Type some notes here..." 
            style={{ width: '100%', height: '150px', padding: '10px', marginTop: '10px' }}
          />
        </main>
      </div>
    )
  }