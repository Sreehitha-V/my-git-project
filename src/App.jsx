import { useState } from 'react'

function App() {
  const [username, setUsername] = useState('');
  const [data, setData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState(null); // Doubt fix: Handles fake usernames
  const [loading, setLoading] = useState(false);

  const searchUser = async () => {
    if (!username) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Fetching Profile
      const userRes = await fetch(`https://api.github.com/users/${username}`);
      
      if (userRes.status === 404) {
        setError("User not found! Please check the spelling.");
        setData(null);
        setRepos([]);
        setLoading(false);
        return;
      }

      const userData = await userRes.json();
      setData(userData);

      // Fetching Repositories (Top 9)
      const repoRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=9`);
      const repoData = await repoRes.json();
      setRepos(repoData);
      
    } catch (err) {
      setError("An error occurred. Please try again.");
    }
    setLoading(false);
  }

  return (
    <div style={{ 
      backgroundColor: '#f6f8fa', 
      minHeight: '100vh', 
      width: '100vw', 
      margin: 0, 
      padding: 0, 
      overflowX: 'hidden',
      fontFamily: '"Segoe UI", Roboto, sans-serif' 
    }}>
      
      {/* HEADER */}
      <nav style={{ 
        background: '#24292e', 
        padding: '15px 40px', 
        color: 'white', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        boxSizing: 'border-box'
      }}>
        <h2 style={{ margin: 0, fontSize: '20px' }}>GIT-GLANCE PRO</h2>
        <div style={{ display: 'flex' }}>
          <input 
            placeholder="Search GitHub Username..." 
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && searchUser()}
            style={{ padding: '10px 15px', width: '250px', borderRadius: '6px 0 0 6px', border: 'none', outline: 'none' }}
          />
          <button onClick={searchUser} style={{ padding: '10px 20px', borderRadius: '0 6px 6px 0', border: 'none', background: '#2ea44f', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>
            {loading ? '...' : 'Search'}
          </button>
        </div>
      </nav>

      {/* ERROR MESSAGE */}
      {error && (
        <div style={{ backgroundColor: '#ffebe9', color: '#cf222e', padding: '15px', textAlign: 'center', fontWeight: 'bold' }}>
          {error}
        </div>
      )}

      {/* MAIN LAYOUT */}
      <div style={{ display: 'flex', width: '100%', boxSizing: 'border-box' }}>
        
        {/* LEFT SIDEBAR: PROFILE */}
        <div style={{ 
          width: '320px', 
          backgroundColor: '#fff', 
          borderRight: '1px solid #d0d7de', 
          padding: '40px 25px',
          flexShrink: 0,
          minHeight: 'calc(100vh - 70px)'
        }}>
          {data ? (
            <div style={{ textAlign: 'center' }}>
              <img src={data.avatar_url} width="100%" style={{ borderRadius: '50%', border: '1px solid #d0d7de', marginBottom: '20px' }} />
              <h2 style={{ margin: '0' }}>{data.name || data.login}</h2>
              <p style={{ color: '#57606a', marginTop: '5px' }}>@{data.login}</p>
              <p style={{ fontSize: '14px', lineHeight: '1.5', margin: '20px 0' }}>{data.bio || "This user has no bio."}</p>
              
              <div style={{ display: 'flex', justifyContent: 'space-around', borderTop: '1px solid #eee', paddingTop: '20px' }}>
                <div style={{ textAlign: 'center' }}><strong>{data.followers}</strong><div style={{ fontSize: '12px' }}>Followers</div></div>
                <div style={{ textAlign: 'center' }}><strong>{data.public_repos}</strong><div style={{ fontSize: '12px' }}>Repos</div></div>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: '#888', marginTop: '50px' }}>
              Search for a user to see their profile details.
            </div>
          )}
        </div>

        {/* RIGHT SIDE: PROJECTS */}
        <div style={{ flexGrow: 1, padding: '40px', backgroundColor: '#f6f8fa' }}>
          <h3 style={{ marginTop: 0, borderBottom: '1px solid #d0d7de', paddingBottom: '10px', color: '#24292e' }}>
            Latest Repositories
          </h3>
          
          {repos.length > 0 ? (
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
              gap: '20px' 
            }}>
              {repos.map(repo => (
                <div key={repo.id} style={{ 
                  background: 'white', 
                  padding: '20px', 
                  borderRadius: '8px', 
                  border: '1px solid #d0d7de',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}>
                  <div>
                    <a href={repo.html_url} target="_blank" rel="noreferrer" style={{ color: '#0969da', fontWeight: 'bold', textDecoration: 'none', fontSize: '16px' }}>
                      {repo.name}
                    </a>
                    <p style={{ fontSize: '13px', color: '#57606a', margin: '10px 0' }}>
                      {repo.description || "No description provided for this repository."}
                    </p>
                  </div>
                  <div style={{ fontSize: '12px', color: '#57606a', display: 'flex', gap: '15px' }}>
                    <span>⭐ {repo.stargazers_count}</span>
                    <span>🍴 {repo.forks_count}</span>
                    <span>{repo.language}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: '#888', marginTop: '100px' }}>
              {loading ? "Searching..." : "Project list will appear here."}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default App